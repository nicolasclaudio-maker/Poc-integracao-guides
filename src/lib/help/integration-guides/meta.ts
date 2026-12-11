import type { IntegrationGuide } from './types'

export const metaGuide: IntegrationGuide = {
  slug: 'meta',
  title: 'Facebook Marketplace & Instagram Shopping (Meta)',
  summary:
    'Configure Page ID, Catalog ID, Access Token e Verify Token no modal do Facebook/Instagram para catálogo de imóveis e recebimento de Lead Ads.',
  estimatedMinutes: 6,
  tier: 'video',
  prerequisites: [
    'Conta do Instagram Profissional (Comercial) vinculada à Página do Facebook.',
    'Acesso de Controle Total no Meta Business Suite / Gerenciador de Comércio.',
  ],
  steps: [
    {
      id: 'localizar-page-id',
      title: 'Copie o Page ID da sua Página do Facebook',
      body: 'No Facebook, acesse **Configurações da Página → Transparência → ID da página** e cole o número em **Page ID** no modal do **Facebook Marketplace** em Configurações → Integrações.',
      field: 'meta-page-id',
      media: {
        kind: 'video',
        src: '/guides/meta/localizar-page-id.webm',
        poster: '/guides/meta/localizar-page-id.jpg',
        alt: 'Localizando o Page ID no Meta Business Suite',
      },
    },
    {
      id: 'configurar-catalogo-feed',
      title: 'Cadastre o Feed XML no Catálogo de Imóveis da Meta',
      body: 'No **Gerenciador de Comércio da Meta**, crie um catálogo do tipo **Imóveis**, informe a URL do **Feed XML** da Lumenimob com atualização diária e copie o **Catalog ID**.',
      field: 'meta-catalog-id',
      media: {
        kind: 'video',
        src: '/guides/meta/configurar-catalogo-feed.webm',
        poster: '/guides/meta/configurar-catalogo-feed.jpg',
        alt: 'Localizando o Catalog ID na aba Catálogos do Meta Business Suite',
      },
    },
    {
      id: 'configurar-lead-ads',
      title: 'Configure Access Token, Verify Token e Webhook de Leads',
      body: 'No **Facebook App → Webhooks → Leadgen**, cadastre a URL **/api/leads/facebook**, informe um **Verify Token** idêntico ao da Lumenimob e cole o **Access Token** permanente.',
      field: 'meta-access-token',
      media: {
        kind: 'video',
        src: '/guides/meta/configurar-lead-ads.webm',
        poster: '/guides/meta/configurar-lead-ads.jpg',
        alt: 'Preenchendo Access Token, Verify Token e copiando Webhook de Leads na Lumenimob',
      },
      warning:
        'Evite usar tokens temporários do Graph API Explorer, pois expiram em poucas horas.',
    },
  ],
  troubleshooting: [
    {
      q: 'Leads do Facebook Lead Ads não chegam na Lumenimob',
      a: 'Verifique se o webhook /api/leads/facebook foi verificado com o mesmo Verify Token e se o Access Token permanente possui permissão leads_retrieval.',
    },
  ],
  keywords: [
    'meta',
    'facebook',
    'instagram',
    'lead ads',
    'marketplace',
    'business suite',
    'page id',
    'catalog id',
    'redes sociais',
  ],
  verifiedAt: '2026-12-10',
}
