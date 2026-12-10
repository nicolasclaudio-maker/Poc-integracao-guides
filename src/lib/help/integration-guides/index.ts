import type { GuideSlug, IntegrationGuide } from './types'
import { interGuide } from './inter'
import { asaasGuide } from './asaas'
import { zapsignGuide } from './zapsign'
import { d4signGuide } from './d4sign'
import { smtpGuide } from './smtp'
import { metaGuide } from './meta'
import { canalProGuide } from './canal-pro'
import { imovelwebGuide } from './imovelweb'
import { whatsappGuide } from './whatsapp'
import { googleAgendaGuide } from './google-agenda'
import { bureauGuide } from './bureau'
import { feedXmlGuide } from './feed-xml'
import { webhookGuide } from './webhook'

export type { GuideMedia, GuideSlug, GuideStep, IntegrationGuide } from './types'

export const INTEGRATION_GUIDES: readonly IntegrationGuide[] = [
  interGuide,
  asaasGuide,
  zapsignGuide,
  d4signGuide,
  smtpGuide,
  metaGuide,
  canalProGuide,
  imovelwebGuide,
  whatsappGuide,
  googleAgendaGuide,
  bureauGuide,
  feedXmlGuide,
  webhookGuide,
] as const

export const GUIDE_BY_SLUG: Record<GuideSlug, IntegrationGuide> = {
  inter: interGuide,
  asaas: asaasGuide,
  zapsign: zapsignGuide,
  d4sign: d4signGuide,
  smtp: smtpGuide,
  meta: metaGuide,
  'canal-pro': canalProGuide,
  imovelweb: imovelwebGuide,
  whatsapp: whatsappGuide,
  'google-agenda': googleAgendaGuide,
  bureau: bureauGuide,
  'feed-xml': feedXmlGuide,
  webhook: webhookGuide,
}

export function getIntegrationGuide(slug: string): IntegrationGuide | undefined {
  return (GUIDE_BY_SLUG as Record<string, IntegrationGuide | undefined>)[slug]
}

export function stepIndexForField(
  guide: IntegrationGuide,
  field?: string,
): number {
  if (!field) return 0
  const idx = guide.steps.findIndex((step) => step.field === field)
  return idx >= 0 ? idx : 0
}

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function searchIntegrationGuides(query: string): IntegrationGuide[] {
  const trimmed = normalize(query.trim())
  if (!trimmed) return [...INTEGRATION_GUIDES]

  return INTEGRATION_GUIDES.filter((guide) => {
    const haystack = normalize(
      [
        guide.title,
        guide.summary,
        guide.slug,
        ...guide.keywords,
        ...guide.steps.map((s) => `${s.title} ${s.body}`),
      ].join(' '),
    )
    return haystack.includes(trimmed)
  })
}
