import type { IntegrationGuide } from './types'

export const webhookGuide: IntegrationGuide = {
  slug: 'webhook',
  title: 'Webhook Externo (Avançado / n8n / Make / ERP)',
  summary:
    'Receba notificações HTTP em tempo real quando leads, contratos ou pagamentos forem atualizados na Lumenimob.',
  estimatedMinutes: 4,
  tier: 'text',
  prerequisites: [
    'Endpoint HTTPS público capaz de receber requisições POST JSON (ex.: n8n, Make, Zapier ou backend próprio).',
  ],
  steps: [
    {
      id: 'definir-url-destino',
      title: 'Informe a URL do Webhook (HTTPS)',
      body: 'Na aba **Configurações → Avançado**, preencha a **URL do Webhook** do seu fluxo (deve começar com **https://**).',
      field: 'webhook-url',
      media: {
        kind: 'image',
        src: '/guides/webhook/definir-url-destino.webp',
        alt: 'Campo URL do Webhook na aba Avançado',
      },
    },
    {
      id: 'configurar-segredo-assinatura',
      title: 'Configure o Secret (HMAC)',
      body: 'Defina um **Secret (HMAC)** para validar o cabeçalho **X-Webhook-Signature** no seu servidor e garantir a autenticidade dos eventos enviados pela Lumenimob.',
      field: 'webhook-secret',
      media: {
        kind: 'image',
        src: '/guides/webhook/configurar-segredo-assinatura.webp',
        alt: 'Campo Secret HMAC e cabeçalho X-Webhook-Signature',
      },
      warning:
        'Responda com status HTTP 2xx em até 5 segundos para evitar retentativas desnecessárias.',
    },
  ],
  troubleshooting: [
    {
      q: 'Meu fluxo n8n / Make não recebeu o evento',
      a: 'Confirme se o workflow está ativado (Production URL, não Test URL) e se a URL salva em Configurações → Avançado usa HTTPS.',
    },
  ],
  keywords: [
    'webhook',
    'api',
    'n8n',
    'make',
    'zapier',
    'erp',
    'hmac',
    'eventos',
    'avançado',
  ],
  verifiedAt: '2026-12-10',
}
