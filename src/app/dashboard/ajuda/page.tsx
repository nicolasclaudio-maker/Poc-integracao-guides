'use client'

import * as React from 'react'
import Link from 'next/link'
import { Clock, ExternalLink, Search } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { IntegrationGuideButton } from '@/components/help/integration-guide'
import { filterManualArticles } from './manual-data'

export default function AjudaPage() {
  const [query, setQuery] = React.useState('')

  const filtered = React.useMemo(() => filterManualArticles(query), [query])
  const integrationArticles = filtered.filter(
    (a) => a.category === 'Integrações',
  )
  const otherArticles = filtered.filter((a) => a.category !== 'Integrações')

  return (
    <div className="space-y-6 pb-20">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">Central de Ajuda</h1>
        <p className="text-sm text-[var(--fg-muted)]">
          Busque por assunto, erro ou integração (ex.:{' '}
          <button
            type="button"
            onClick={() => setQuery('certificado')}
            className="cursor-pointer font-medium text-[var(--accent-fg)] hover:underline"
          >
            certificado
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => setQuery('senha de app')}
            className="cursor-pointer font-medium text-[var(--accent-fg)] hover:underline"
          >
            senha de app
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => setQuery('vrsync')}
            className="cursor-pointer font-medium text-[var(--accent-fg)] hover:underline"
          >
            vrsync
          </button>
          ).
        </p>
      </div>

      {/* Search bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--fg-muted)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar na Central de Ajuda (ex.: certificado, Inter, SMTP, webhook)..."
          aria-label="Buscar na Central de Ajuda"
          className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] pl-10 pr-4 text-sm text-[var(--fg)] shadow-xs outline-none focus:border-[var(--accent)]"
        />
      </div>

      {/* Seção Integrações (gerada automaticamente do catálogo) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">Integrações</h2>
          <Badge variant="outline">
            {integrationArticles.length} guia
            {integrationArticles.length === 1 ? '' : 's'}
          </Badge>
        </div>

        {integrationArticles.length === 0 ? (
          <Card>
            <CardContent className="py-6 text-center text-sm text-[var(--fg-muted)]">
              Nenhum guia de integração encontrado para &ldquo;{query}&rdquo;.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {integrationArticles.map((article) => (
              <Card key={article.id} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary">Integrações</Badge>
                    {article.estimatedMinutes && (
                      <span className="inline-flex items-center gap-1 text-xs text-[var(--fg-muted)]">
                        <Clock className="h-3 w-3" />~{article.estimatedMinutes}{' '}
                        min
                      </span>
                    )}
                  </div>
                  <CardTitle className="pt-1">{article.title}</CardTitle>
                  <CardDescription>{article.summary}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap items-center justify-between gap-2 pt-0">
                  {article.guideSlug && (
                    <>
                      <IntegrationGuideButton
                        slug={article.guideSlug}
                        label="Abrir guia passo a passo"
                      />
                      <Link
                        href={`/manual/integracoes/${article.guideSlug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--fg-muted)] transition hover:text-[var(--accent-fg)]"
                      >
                        Ver página pública
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Outros artigos */}
      {otherArticles.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">Manual Geral</h2>
            <span className="text-xs text-[var(--fg-muted)]">
              Disponível no app completo
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {otherArticles.map((article) => (
              <Card
                key={article.id}
                variant="ghost"
                className="border-dashed bg-[var(--bg-subtle)]/40"
              >
                <CardHeader>
                  <Badge variant="outline" className="w-fit">
                    {article.category}
                  </Badge>
                  <CardTitle className="pt-1 text-sm">
                    {article.title}
                  </CardTitle>
                  <CardDescription className="text-xs">
                    {article.summary}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
