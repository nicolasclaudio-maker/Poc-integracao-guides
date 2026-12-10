'use client'

import * as React from 'react'
import { usePathname, useRouter } from 'next/navigation'
import {
  ChevronDown,
  ChevronUp,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ScenarioPreset {
  label: string
  href: string
  tab?: 'cobrancas' | 'assinatura' | 'integracoes' | 'agenda' | 'email' | 'avancado'
  billing?: 'inter' | 'asaas'
  signature?: 'zapsign' | 'd4sign'
}

const PRESETS: ScenarioPreset[] = [
  { label: 'Inter mTLS', href: '/dashboard/settings?tab=cobrancas&billing=inter', tab: 'cobrancas', billing: 'inter' },
  { label: 'Asaas', href: '/dashboard/settings?tab=cobrancas&billing=asaas', tab: 'cobrancas', billing: 'asaas' },
  { label: 'D4Sign', href: '/dashboard/settings?tab=assinatura&signature=d4sign', tab: 'assinatura', signature: 'd4sign' },
  { label: 'SMTP', href: '/dashboard/settings?tab=email', tab: 'email' },
  { label: 'Bureau / Portais', href: '/dashboard/settings?tab=integracoes', tab: 'integracoes' },
  { label: 'Distribuição', href: '/dashboard/distribution' },
  { label: 'Ajuda', href: '/dashboard/ajuda' },
  { label: 'Manual Público', href: '/manual/integracoes' },
]

const COLLAPSED_STORAGE_KEY = 'lumenimob-poc-bar-collapsed'

function readBarCollapsed(): boolean {
  if (typeof window === 'undefined') return true
  try {
    return sessionStorage.getItem(COLLAPSED_STORAGE_KEY) !== 'false'
  } catch {
    return true
  }
}

function subscribeBarCollapsed(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener('poc-bar-collapsed-change', callback)
  return () => window.removeEventListener('poc-bar-collapsed-change', callback)
}

export function PocScenarioBar() {
  const router = useRouter()
  const pathname = usePathname()
  const collapsed = React.useSyncExternalStore(
    subscribeBarCollapsed,
    readBarCollapsed,
    () => true,
  )
  const [guidesOn, setGuidesOn] = React.useState(
    process.env.NEXT_PUBLIC_POC_INTEGRATION_GUIDES !== 'false',
  )

  const toggleCollapsed = () => {
    const next = !collapsed
    try {
      sessionStorage.setItem(COLLAPSED_STORAGE_KEY, String(next))
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event('poc-bar-collapsed-change'))
  }

  const toggleFlag = () => {
    const next = !guidesOn
    setGuidesOn(next)
    document.documentElement.dataset.integrationGuides = next ? 'on' : 'off'
    window.dispatchEvent(new Event('integration-guides-flag-change'))
  }

  const handlePreset = (preset: ScenarioPreset) => {
    if (pathname === '/dashboard/settings' && preset.tab) {
      window.dispatchEvent(
        new CustomEvent('poc-select-scenario', {
          detail: {
            tab: preset.tab,
            billing: preset.billing,
            signature: preset.signature,
          },
        }),
      )
    }
    router.push(preset.href)
  }

  const handleReset = () => {
    window.dispatchEvent(new Event('poc-reset-forms'))
  }

  return (
    <aside
      aria-label="Cenários da POC"
      data-testid="poc-scenario-bar"
      className="fixed bottom-3 right-3 z-40 max-w-[calc(100vw-1.5rem)] rounded-xl border border-[var(--border)] bg-[var(--surface)]/95 shadow-lg backdrop-blur"
    >
      <div className="flex items-center justify-between gap-3 px-3 py-2">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span className="text-xs font-semibold">Cenários da POC</span>
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            size="sm"
            variant={guidesOn ? 'default' : 'outline'}
            onClick={toggleFlag}
            data-testid="poc-flag-toggle"
            className="h-7 px-2.5 text-[11px]"
          >
            Guias: {guidesOn ? 'ON' : 'OFF'}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={toggleCollapsed}
            aria-expanded={!collapsed}
            aria-label={collapsed ? 'Expandir barra da POC' : 'Recolher barra da POC'}
            data-testid="poc-bar-toggle"
            className="h-7 w-7 p-0"
          >
            {collapsed ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </Button>
        </div>
      </div>

      {!collapsed && (
        <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--border)] px-3 py-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => handlePreset(preset)}
              className="cursor-pointer rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-[11px] font-medium text-[var(--fg-muted)] transition hover:border-[var(--accent)] hover:text-[var(--fg)]"
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={handleReset}
            data-testid="poc-reset-btn"
            className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-1 text-[11px] font-medium text-[var(--fg)] transition hover:border-[var(--accent)]"
          >
            <RotateCcw className="h-3 w-3" />
            Resetar
          </button>
        </div>
      )}
    </aside>
  )
}
