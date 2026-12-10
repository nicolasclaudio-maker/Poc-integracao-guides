'use client'

import * as React from 'react'
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  RefreshCw,
  Rss,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  GuideFieldHint,
  IntegrationGuideButton,
} from '@/components/help/integration-guide'
import type { GuideSlug } from '@/lib/help/integration-guides'

interface Portal {
  name: string
  key: string
  type: 'xml_feed' | 'social'
  description: string
  guideSlug: GuideSlug
}

const PORTALS: Portal[] = [
  {
    name: 'ZAP Imóveis',
    key: 'zap',
    type: 'xml_feed',
    description: 'Feed XML automático no padrão ZAP/VivaReal (Canal Pro).',
    guideSlug: 'canal-pro',
  },
  {
    name: 'VivaReal',
    key: 'vivareal',
    type: 'xml_feed',
    description: 'Mesmo feed XML — compatível com ZAP e VivaReal.',
    guideSlug: 'canal-pro',
  },
  {
    name: 'ImovelWeb',
    key: 'imovelweb',
    type: 'xml_feed',
    description: 'Feed XML compatível com o ImovelWeb.',
    guideSlug: 'imovelweb',
  },
  {
    name: 'OLX',
    key: 'olx',
    type: 'xml_feed',
    description: 'Feed XML para integração com OLX Imóveis.',
    guideSlug: 'canal-pro',
  },
  {
    name: 'Facebook Marketplace',
    key: 'facebook',
    type: 'social',
    description: 'Feed de catálogo para Facebook Marketplace e Instagram.',
    guideSlug: 'meta',
  },
  {
    name: 'Instagram',
    key: 'instagram',
    type: 'social',
    description: 'Catálogo de imóveis para Shopping no Instagram.',
    guideSlug: 'meta',
  },
]

const BASE_FEED_URL = 'https://app.lumenimob.com.br/api/feed?company_id=demo-imob'

export default function DistributionPage() {
  const [activePortals, setActivePortals] = React.useState<
    Record<string, boolean>
  >({
    zap: true,
    vivareal: true,
    imovelweb: false,
    olx: false,
    facebook: false,
    instagram: false,
  })
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null)
  const [syncedAt, setSyncedAt] = React.useState<string>('há 12 min')

  React.useEffect(() => {
    const onReset = () => {
      setActivePortals({
        zap: true,
        vivareal: true,
        imovelweb: false,
        olx: false,
        facebook: false,
        instagram: false,
      })
      setSyncedAt('há 12 min')
    }
    window.addEventListener('poc-reset-forms', onReset)
    return () => window.removeEventListener('poc-reset-forms', onReset)
  }, [])

  const copyUrl = async (url: string, key: string) => {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      // Clipboard may be unavailable in headless environments
    }
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 1800)
  }

  const togglePortal = (key: string) => {
    setActivePortals((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="space-y-6 pb-20">
      <span className="sr-only" role="status" aria-live="polite">
        {copiedKey ? 'URL copiada para a área de transferência.' : ''}
      </span>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Distribuição</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Publique seus imóveis automaticamente nos principais portais e
            catálogos Meta.
          </p>
        </div>
        <IntegrationGuideButton slug="feed-xml" label="Como funciona o Feed" />
      </div>

      {/* Feed XML Geral (espelho exato de imobsaas/distribution) */}
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <Rss className="h-5 w-5 text-[var(--accent)]" />
              <div>
                <CardTitle>Feed XML</CardTitle>
                <CardDescription>
                  URL do feed com 42 imóveis ativos. Cadastre esta URL nos
                  portais para sincronização automática.
                </CardDescription>
              </div>
            </div>
            <Badge variant="success" dot>
              Atualizado {syncedAt}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-muted-foreground">
              URL do Feed XML Geral
            </span>
            <GuideFieldHint slug="feed-xml" field="feed-xml-url" />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <code className="min-w-[200px] flex-1 overflow-x-auto whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2 font-mono text-xs text-[var(--fg)]">
              {BASE_FEED_URL}
            </code>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void copyUrl(BASE_FEED_URL, 'main')}
            >
              {copiedKey === 'main' ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedKey === 'main' ? 'Copiado' : 'Copiar'}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSyncedAt('agora mesmo')}
              title="Forçar sincronização do feed"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Sincronizar
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            Feeds são atualizados automaticamente a cada 2 horas. Para feeds
            filtrados por portal, ative o portal desejado abaixo e utilize a URL
            com <code className="rounded bg-[var(--bg-subtle)] px-1">?target=</code>.
          </p>
        </CardContent>
      </Card>

      {/* Grid dos 6 portais reais do imobsaas */}
      <div className="grid gap-4 sm:grid-cols-2">
        {PORTALS.map((portal) => {
          const isActive = !!activePortals[portal.key]
          const portalFeedUrl = `${BASE_FEED_URL}&target=${portal.key}`

          return (
            <Card key={portal.key}>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <CardTitle className="text-base">{portal.name}</CardTitle>
                    <CardDescription className="mt-1">
                      {portal.description}
                    </CardDescription>
                  </div>
                  <Badge variant={isActive ? 'success' : 'secondary'} dot={isActive}>
                    {isActive ? 'Ativo' : 'Inativo'}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                {isActive && (
                  <div className="flex items-center gap-2">
                    <code className="flex-1 overflow-x-auto whitespace-nowrap rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-1.5 font-mono text-[11px]">
                      {portalFeedUrl}
                    </code>
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      aria-label={
                        copiedKey === portal.key
                          ? `URL do feed de ${portal.name} copiada`
                          : `Copiar URL do feed de ${portal.name}`
                      }
                      onClick={() => void copyUrl(portalFeedUrl, portal.key)}
                    >
                      {copiedKey === portal.key ? (
                        <CheckCircle2 className="h-3 w-3 text-[var(--success)]" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      asChild
                    >
                      <a
                        href={`/manual/integracoes/${portal.guideSlug}`}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Abrir manual de ${portal.name}`}
                      >
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </Button>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <IntegrationGuideButton
                    slug={portal.guideSlug}
                    label="Como configurar"
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant={isActive ? 'outline' : 'default'}
                    onClick={() => togglePortal(portal.key)}
                  >
                    {isActive ? 'Desativar' : 'Ativar'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
