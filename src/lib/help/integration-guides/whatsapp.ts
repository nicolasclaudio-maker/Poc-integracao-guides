import type { IntegrationGuide } from './types'

export const whatsappGuide: IntegrationGuide = {
  slug: 'whatsapp',
  title: 'WhatsApp Business (Contato com Leads)',
  summary:
    'Configure o número comercial do WhatsApp e a mensagem padrão da imobiliária para atendimento rápido de leads.',
  estimatedMinutes: 2,
  tier: 'image',
  prerequisites: [
    'Número de telefone comercial ativo no WhatsApp ou WhatsApp Business.',
  ],
  steps: [
    {
      id: 'informar-numero-whatsapp',
      title: 'Informe o número do WhatsApp com DDI e DDD',
      body: 'Em **Configurações → Integrações → WhatsApp Business**, preencha o **Número do WhatsApp** no formato internacional sem sinal de mais (exemplo: **5511999999999**).',
      field: 'whatsapp-phone',
      media: {
        kind: 'image',
        src: '/guides/whatsapp/informar-numero-whatsapp.webp',
        alt: 'Campo de número do WhatsApp Business na Lumenimob',
      },
    },
    {
      id: 'definir-mensagem-padrao',
      title: 'Personalize a Mensagem Padrão com variáveis',
      body: 'Configure a **Mensagem Padrão** usada ao iniciar conversas com leads. Você pode usar **{nome}** para o nome do lead e **{empresa}** para o nome da sua imobiliária.',
      field: 'whatsapp-default-message',
      media: {
        kind: 'image',
        src: '/guides/whatsapp/definir-mensagem-padrao.webp',
        alt: 'Campo de mensagem padrão com variáveis do WhatsApp Business',
      },
    },
    {
      id: 'ativar-canal',
      title: 'Salve e ative o WhatsApp Business',
      body: 'Clique em **Ativar Portal / Salvar** no modal. Os botões de atendimento rápido nos leads e no portal público passarão a usar o número e o texto configurados.',
      media: {
        kind: 'image',
        src: '/guides/whatsapp/ativar-canal.webp',
        alt: 'Botão Ativar Portal no modal WhatsApp Business',
      },
    },
  ],
  troubleshooting: [
    {
      q: 'O link do WhatsApp abre com número inválido',
      a: 'Confira se incluiu o código do país (55) + DDD + número completo apenas com dígitos, sem espaços, parênteses ou sinal de +.',
    },
  ],
  keywords: [
    'whatsapp',
    'mensagens',
    'mensagem padrão',
    'atendimento',
    'leads',
  ],
  verifiedAt: '2026-12-10',
}
