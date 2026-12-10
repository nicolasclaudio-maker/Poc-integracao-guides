import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { AlertTriangle, ArrowLeft, CheckCircle2, Clock } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { GuideStepMedia } from '@/components/help/integration-guide'
import {
  INTEGRATION_GUIDES,
  getIntegrationGuide,
} from '@/lib/help/integration-guides'
import { renderBold } from '@/lib/help/render-bold'

export function generateStaticParams() {
  return INTEGRATION_GUIDES.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const guide = getIntegrationGuide(slug)
  if (!guide) {
    return { title: 'Guia não encontrado — Lumenimob' }
  }
  return {
    title: `${guide.title} — Manual Lumenimob`,
    description: guide.summary,
  }
}

export default async function ManualIntegracaoSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const guide = getIntegrationGuide(slug)

  if (!guide) {
    notFound()
  }

  return (
    <article className="mx-auto max-w-3xl space-y-8 pb-20">
      <div className="space-y-3">
        <Link
          href="/manual/integracoes"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--fg-muted)] transition hover:text-[var(--accent-fg)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Voltar para todas as integrações
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">
            <Clock className="h-3 w-3" />~{guide.estimatedMinutes} min
          </Badge>
          <Badge variant="outline">{guide.steps.length} passos</Badge>
          <Badge variant="outline">Verificado em {guide.verifiedAt}</Badge>
        </div>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {guide.title}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
          {guide.summary}
        </p>
      </div>

      {/* Pré-requisitos */}
      {guide.prerequisites.length > 0 && (
        <Card>
          <CardContent className="space-y-2 py-4">
            <h2 className="text-sm font-semibold text-[var(--fg)]">
              Antes de começar (Pré-requisitos)
            </h2>
            <ul className="space-y-1.5 text-sm text-[var(--fg-muted)]">
              {guide.prerequisites.map((req) => (
                <li key={req} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Passos verticais */}
      <ol className="space-y-6">
        {guide.steps.map((step, index) => (
          <li
            key={step.id}
            id={step.id}
            className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <div className="space-y-1.5">
              <span className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-fg)]">
                Passo {index + 1} de {guide.steps.length}
              </span>
              <h2 className="text-lg font-semibold text-[var(--fg)]">
                {step.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                {renderBold(step.body)}
              </p>
            </div>

            <GuideStepMedia
              media={step.media}
              tier={guide.tier}
              stepTitle={step.title}
              showPlaceholder={false}
            />

            {step.warning && (
              <div className="flex items-start gap-2.5 rounded-lg border border-[var(--amber)]/35 bg-[var(--amber-subtle)] px-3.5 py-2.5 text-xs text-[var(--amber-fg)]">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <p>{step.warning}</p>
              </div>
            )}
          </li>
        ))}
      </ol>

      {/* Problemas comuns */}
      {guide.troubleshooting.length > 0 && (
        <section className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="text-lg font-semibold">Problemas comuns</h2>
          <dl className="divide-y divide-[var(--border)] text-sm">
            {guide.troubleshooting.map((item) => (
              <div key={item.q} className="py-3 first:pt-1 last:pb-0">
                <dt className="font-semibold text-[var(--fg)]">{item.q}</dt>
                <dd className="mt-1 text-[var(--fg-muted)]">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </article>
  )
}
