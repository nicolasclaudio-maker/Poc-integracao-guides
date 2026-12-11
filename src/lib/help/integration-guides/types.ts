export type GuideSlug =
  | 'inter'
  | 'asaas'
  | 'zapsign'
  | 'd4sign'
  | 'smtp'
  | 'canal-pro'
  | 'imovelweb'
  | 'feed-xml'
  | 'meta'
  | 'whatsapp'
  | 'google-agenda'
  | 'webhook'
  | 'bureau'

export type GuideMedia =
  | { kind: 'video'; src: string; poster: string; alt: string }
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'youtube'; videoId: string; title: string; startSeconds?: number }
  | { kind: 'link'; href: string; label: string; description: string }

export interface GuideStep {
  id: string
  title: string
  body: string
  media?: GuideMedia
  field?: string
  warning?: string
}

export interface IntegrationGuide {
  slug: GuideSlug
  title: string
  summary: string
  estimatedMinutes: number
  tier: 'video' | 'image' | 'text'
  prerequisites: string[]
  steps: GuideStep[]
  troubleshooting: { q: string; a: string }[]
  keywords: string[]
  verifiedAt: string
}
