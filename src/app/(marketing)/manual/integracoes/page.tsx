import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Clock, Film, FileText, Image as ImageIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { MarketingFaq } from '@/components/marketing/faq'
import {
  INTEGRATION_GUIDES,
  type IntegrationGuide,
} from '@/lib/help/integration-guides'

export const metadata: Metadata = {
  title: 'Manual de Integrações — Lumenimob',
  description:
    'Guias passo a passo públicos para configurar Banco Inter, Asaas, ZapSign, D4Sign, SMTP, portais imobiliários, Meta, WhatsApp, Google Agenda, Bureau e Webhook.',
}

function tierBadge(tier: IntegrationGuide['tier']) {
  if (tier === 'video') {
    return (
      <Badge variant="outline">
        <Film className="h-3 w-3" />
        Vídeo curto
      </Badge>
    )
  }
  if (tier === 'image') {
    return (
      <Badge variant="outline">
        <ImageIcon className="h-3 w-3" />
        Print anotado
      </Badge>
    )
  }
  return (
    <Badge variant="outline">
      <FileText className="h-3 w-3" />
      Texto
    </Badge>
  )
}

export default function ManualIntegracoesIndexPage() {
  return (
    <div className="space-y-8 pb-20">
      <div className="space-y-2">
        <Badge variant="success">Acesso público • Sem login</Badge>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Manual de Integrações da Lumenimob
        </h1>
        <p className="max-w-3xl text-sm text-[var(--fg-muted)] sm:text-base">
          Escolha uma integração abaixo para ver o passo a passo completo,
          pré-requisitos e soluções para problemas comuns.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {INTEGRATION_GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/manual/integracoes/${guide.slug}`}
            className="group block"
          >
            <Card className="flex h-full flex-col justify-between transition group-hover:border-[var(--accent)]">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  {tierBadge(guide.tier)}
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--fg-muted)]">
                    <Clock className="h-3 w-3" />~{guide.estimatedMinutes} min
                  </span>
                </div>
                <CardTitle className="pt-2">{guide.title}</CardTitle>
                <CardDescription>{guide.summary}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-fg)]">
                  Ler guia ({guide.steps.length} passos)
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <MarketingFaq />
    </div>
  )
}
