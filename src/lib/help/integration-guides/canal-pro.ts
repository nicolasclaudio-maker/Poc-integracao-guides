import type { IntegrationGuide } from './types'

export const canalProGuide: IntegrationGuide = {
  slug: 'canal-pro',
  title: 'Canal Pro (ZAP Imóveis, VivaReal e OLX)',
  summary:
    'Ative a sincronização automática dos seus imóveis com ZAP, VivaReal e OLX informando a URL do Feed XML VRSync no Canal Pro.',
  estimatedMinutes: 4,
  tier: 'image',
  prerequisites: [
    'Contrato ativo com o Grupo OLX / Canal Pro.',
    'Pelo menos um imóvel marcado para publicação em portais na Lumenimob.',
  ],
  steps: [
    {
      id: 'copiar-url-xml',
      title: 'Copie a URL do Feed XML VRSync na Lumenimob',
      body: 'No card **Canal Pro** (em Configurações → Integrações ou Distribuição), clique em **Copiar URL do Feed** para copiar o link exclusivo da sua carteira.',
      field: 'canal-pro-feed-url',
      media: {
        kind: 'image',
        src: '/guides/canal-pro/copiar-url-xml.webp',
        alt: 'Modal ZAP Imóveis mostrando Feed XML e Webhook de Leads',
      },
    },
    {
      id: 'cadastrar-carga-canal-pro',
      title: 'Cole a URL na aba Carga / Integrador do Canal Pro',
      body: 'Acesse o painel **Canal Pro**, vá em **Configurações → Carga de Imóveis (XML)**, selecione o formato **VRSync** e cole a URL copiada da Lumenimob.',
      media: {
        kind: 'link',
        href: 'https://developers.grupozap.com/',
        label: 'Documentação VRSync',
        description:
          'Portal oficial de integradores do Grupo OLX (Canal Pro / ZAP / VivaReal / OLX) com especificações da carga XML VRSync.',
      },
    },
    {
      id: 'validar-primeira-carga',
      title: 'Acompanhe a primeira importação',
      body: 'Salve e aguarde o ciclo de leitura do Canal Pro (normalmente entre 2 e 4 horas). Imóveis com fotos e endereço completo aparecem primeiro nos resultados.',
      media: {
        kind: 'image',
        src: '/guides/canal-pro/validar-primeira-carga.webp',
        alt: 'Card ZAP Imóveis ativo na tela Distribuição',
      },
      warning:
        'Caso já tenha outro integrador configurado no Canal Pro, remova a URL antiga antes de salvar a nova para evitar anúncios duplicados.',
    },
  ],
  troubleshooting: [
    {
      q: 'Imóvel publicado na Lumenimob não aparece no ZAP/VivaReal',
      a: 'Verifique se o imóvel está com status Ativo, marcado para envio a portais e com CEP, valor e ao menos 1 foto válidos.',
    },
  ],
  keywords: [
    'canal pro',
    'zap',
    'zap imóveis',
    'vivareal',
    'olx',
    'vrsync',
    'xml',
    'portal',
  ],
  verifiedAt: '2026-12-10',
}
