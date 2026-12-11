import type { IntegrationGuide } from './types'

export const asaasGuide: IntegrationGuide = {
  slug: 'asaas',
  title: 'Asaas (Boletos, Pix, Cartão e Repasses)',
  summary:
    'Gere sua API Key no painel do Asaas e cadastre a URL de webhook da Lumenimob para baixa automática de aluguéis e repasses.',
  estimatedMinutes: 4,
  tier: 'video',
  prerequisites: [
    'Conta PJ aprovada no Asaas com acesso de Administrador.',
    'Celular com autenticação em dois fatores (2FA) para confirmar a geração da chave.',
  ],
  steps: [
    {
      id: 'abrir-integracoes',
      title: 'Acesse Minha Conta → Integrações no Asaas',
      body: 'Faça login no painel do **Asaas**, clique no avatar da sua conta no canto superior direito e abra **Integrações → Chaves de API**.',
      media: {
        kind: 'youtube',
        videoId: 'YraftCxynLU',
        title:
          'Sandbox Asaas: como testar sua Integração API (passo a passo) | Asaas Dev',
      },
    },
    {
      id: 'gerar-api-key',
      title: 'Gere e copie a API Key',
      body: 'Clique em **Gerar nova chave de API**, dê o nome **Lumenimob** e confirme com seu código 2FA. Selecione o **Ambiente** (Sandbox ou Produção) e cole a chave no campo **API Key** na Lumenimob.',
      field: 'asaas-api-key',
      media: {
        kind: 'youtube',
        videoId: 'YraftCxynLU',
        title:
          'Sandbox Asaas: como testar sua Integração API (passo a passo) | Asaas Dev',
      },
      warning:
        'O Asaas exibe a chave completa apenas uma vez. Se fechar a janela antes de colar, será preciso gerar outra.',
    },
    {
      id: 'configurar-webhook',
      title: 'Cadastre a URL de Webhook no Asaas',
      body: 'Em **Integrações → Webhooks** no Asaas, clique em **Adicionar Webhook**, cole a URL **/api/asaas/webhook** exibida na Lumenimob e habilite os eventos de cobrança recebida/confirmada.',
      field: 'asaas-webhook-url',
      media: {
        kind: 'video',
        src: '/guides/asaas/configurar-webhook.webm',
        poster: '/guides/asaas/configurar-webhook.jpg',
        alt: 'Copiando URL de webhook do Asaas na Lumenimob',
      },
    },
  ],
  troubleshooting: [
    {
      q: 'Boletos são emitidos, mas o pagamento não dá baixa automática',
      a: 'Verifique se o Webhook está ativo no Asaas apontando para /api/asaas/webhook com os eventos PAYMENT_RECEIVED e PAYMENT_CONFIRMED habilitados.',
    },
    {
      q: 'Erro de ambiente (Sandbox vs. Produção)',
      a: 'Chaves geradas em sandbox.asaas.com funcionam apenas com Ambiente = Sandbox. Para cobranças reais, use a chave criada em asaas.com com Ambiente = Produção.',
    },
  ],
  keywords: [
    'asaas',
    'api key',
    'chave api',
    'boleto',
    'pix',
    'webhook',
    'cobrança',
    'baixa automática',
  ],
  verifiedAt: '2026-12-10',
}
