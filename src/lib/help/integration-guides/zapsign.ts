import type { IntegrationGuide } from './types'

export const zapsignGuide: IntegrationGuide = {
  slug: 'zapsign',
  title: 'ZapSign (Assinatura Eletrônica)',
  summary:
    'Obtenha o Token da API na ZapSign para enviar contratos de locação e venda diretamente da Lumenimob.',
  estimatedMinutes: 3,
  tier: 'video',
  prerequisites: [
    'Conta ativa na ZapSign em plano com acesso à API.',
  ],
  steps: [
    {
      id: 'abrir-configuracoes-api',
      title: 'Abra Configurações → Integrações na ZapSign',
      body: 'No painel da **ZapSign**, clique em **Configurações** no menu lateral esquerdo e selecione a aba **Integrações / API**.',
    },
    {
      id: 'copiar-api-token',
      title: 'Copie o Token de Produção',
      body: 'Localize o campo **Token da API (Produção)**, clique em **Copiar** e cole no campo **API Token** na Lumenimob.',
      field: 'zapsign-api-token',
      warning:
        'Não confunda o Token de Sandbox com o de Produção; documentos enviados em Sandbox possuem marca d’água e não têm validade jurídica.',
    },
    {
      id: 'ativar-webhook-zapsign',
      title: 'Salve e valide o retorno de status',
      body: 'Salve a configuração na Lumenimob. A cada documento enviado, a plataforma registra automaticamente o webhook de retorno para atualizar o status de assinatura.',
    },
  ],
  troubleshooting: [
    {
      q: 'Erro "Token inválido ou plano sem API"',
      a: 'Verifique se o seu plano atual da ZapSign inclui envios via API e se não há espaços extras ao colar o token.',
    },
  ],
  keywords: [
    'zapsign',
    'assinatura eletrônica',
    'assinatura digital',
    'contrato',
    'api token',
  ],
  verifiedAt: '2026-12-10',
}
