'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Share2,
  Settings,
  Menu,
  X,
  HelpCircle,
  BookOpen,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { LogoHorizonte } from '@/components/branding/logo-horizonte'
import { ThemeToggle } from '@/components/dashboard/theme-toggle'
import { Button } from '@/components/ui/button'

interface NavItem {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
}

const navGroups: { label: string; items: NavItem[] }[] = [
  {
    label: 'Início',
    items: [{ href: '/', label: 'Hub', icon: LayoutDashboard }],
  },
  {
    label: 'Distribuição',
    items: [{ href: '/dashboard/distribution', label: 'Portais', icon: Share2 }],
  },
  {
    label: 'Empresa',
    items: [
      { href: '/dashboard/settings', label: 'Configurações', icon: Settings },
      { href: '/dashboard/ajuda', label: 'Ajuda', icon: HelpCircle },
    ],
  },
]

const PAGE_TITLES: Record<string, string> = {
  '/dashboard/distribution': 'Distribuição',
  '/dashboard/settings': 'Configurações',
  '/dashboard/ajuda': 'Central de Ajuda',
}

function getPageTitle(pathname: string): string {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname]
  for (const [key, val] of Object.entries(PAGE_TITLES)) {
    if (pathname.startsWith(key)) return val
  }
  return 'Painel'
}

function readIsDesktop(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return true
  return window.matchMedia('(min-width: 1024px)').matches
}

function subscribeIsDesktop(callback: () => void): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {}
  const mq = window.matchMedia('(min-width: 1024px)')
  mq.addEventListener('change', callback)
  return () => mq.removeEventListener('change', callback)
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = React.useState(false)
  const isDesktop = React.useSyncExternalStore(
    subscribeIsDesktop,
    readIsDesktop,
    () => true,
  )

  React.useEffect(() => {
    if (!sidebarOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSidebarOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [sidebarOpen])

  const sidebarInert = !isDesktop && !sidebarOpen

  return (
    <div className="flex min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar (navy escura Lumenimob) */}
      <aside
        id="dashboard-sidebar"
        aria-label="Navegação lateral"
        inert={sidebarInert || undefined}
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex flex-col border-r transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        )}
        style={{
          width: 'var(--sidebar-width)',
          minWidth: 'var(--sidebar-width)',
          background: 'var(--sidebar-bg)',
          borderColor: 'var(--sidebar-line)',
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 px-4"
          style={{
            height: 'var(--topbar-height)',
            borderBottom: '1px solid var(--sidebar-line)',
          }}
        >
          <LogoHorizonte orientation="mark" size="md" tone="dark-bg" />
          <span
            className="text-lg font-bold tracking-tight"
            style={{ color: 'var(--sidebar-fg)' }}
          >
            Lumenimob
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-2 py-2.5">
          {navGroups.map((group) => (
            <div key={group.label} className="mb-4">
              <div
                className="mb-0.5 px-2"
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--sidebar-fg-muted)',
                }}
              >
                {group.label}
              </div>
              {group.items.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`)

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      'flex w-full items-center gap-[9px] rounded-lg px-2 py-[7px] text-left text-[13.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sidebar-active-fg)]',
                      isActive
                        ? 'bg-[var(--sidebar-active-bg)] font-semibold text-[var(--sidebar-active-fg)]'
                        : 'font-medium text-[var(--sidebar-fg)] hover:bg-white/5',
                    )}
                  >
                    <item.icon className="h-[15px] w-[15px]" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </div>
          ))}
          <p className="mt-4 px-2 text-[11px] leading-relaxed text-[var(--sidebar-fg-muted)]">
            Demais módulos (Imóveis, Leads, Contratos, Financeiro) disponíveis no app completo.
          </p>
        </nav>

        {/* User footer */}
        <div
          className="flex shrink-0 items-center gap-[9px] px-3.5 py-2.5"
          style={{ borderTop: '1px solid var(--sidebar-line)' }}
        >
          <div
            className="flex shrink-0 items-center justify-center"
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: 'var(--sidebar-active-bg)',
              color: 'var(--sidebar-active-fg)',
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            IM
          </div>
          <div className="min-w-0">
            <div
              className="truncate text-[13px] font-semibold"
              style={{ color: 'var(--sidebar-fg)' }}
            >
              Imobiliária Piloto
            </div>
            <div
              className="truncate text-[11px]"
              style={{ color: 'var(--sidebar-fg-muted)' }}
            >
              POC • Modo Demonstração
            </div>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar — desktop */}
        <header
          className="hidden shrink-0 items-center gap-3 px-6 lg:flex"
          style={{
            height: 'var(--topbar-height)',
            background: 'var(--surface)',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div className="min-w-0 shrink truncate text-sm font-medium text-[var(--fg-muted)]">
            Painel <span aria-hidden="true">/</span>{' '}
            <span className="text-[var(--fg)]">{getPageTitle(pathname)}</span>
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href="/manual/integracoes">
                <BookOpen className="h-3.5 w-3.5" />
                Manual Público
              </Link>
            </Button>
            <ThemeToggle />
          </div>
        </header>

        {/* Topbar — mobile */}
        <header
          className="flex shrink-0 items-center justify-between px-4 lg:hidden"
          style={{
            height: 'var(--topbar-height)',
            background: 'var(--surface)',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              className="cursor-pointer rounded-md p-1.5 text-[var(--fg-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-expanded={sidebarOpen}
              aria-controls="dashboard-sidebar"
              aria-label={sidebarOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {sidebarOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
            <LogoHorizonte orientation="inline" size="sm" />
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <ThemeToggle />
          </div>
        </header>

        {/* Content */}
        <main
          className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 lg:p-6"
          style={{ background: 'var(--bg)' }}
        >
          <div className="mx-auto max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  )
}
