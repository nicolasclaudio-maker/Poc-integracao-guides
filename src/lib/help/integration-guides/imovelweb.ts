import type { IntegrationGuide } from './types'

export const imovelwebGuide: IntegrationGuide = {
  slug: 'imovelweb',
  title: 'ImovelWeb (OpenNavent XML)',
  summary:
    'Publique sua carteira de imóveis automaticamente no ImovelWeb usando a URL XML OpenNavent gerada pela Lumenimob.',
  estimatedMinutes: 4,
  tier: 'image',
  prerequisites: [
    'Conta de anunciante profissional ativa no painel do ImovelWeb.',
  ],
  steps: [
    {
      id: 'copiar-feed-imovelweb',
      title: 'Copie a URL XML OpenNavent na Lumenimob',
      body: 'Na seção **Integrações → Portais**, localize o card **ImovelWeb** e clique em **Copiar URL do Feed**.',
      field: 'imovelweb-feed-url',
      media: {
        kind: 'image',
        src: '/guides/imovelweb/copiar-feed-imovelweb.webp',
        alt: 'Modal ImovelWeb destacando código do portal e Feed XML',
      },
    },
    {
      id: 'solicitar-integracao-imovelweb',
      title: 'Informe a URL no painel ou suporte do ImovelWeb',
      body: 'No painel do **ImovelWeb**, abra **Integrações → Integrador XML** (ou solicite ao seu executivo de contas) e informe a URL copiada indicando o padrão **OpenNavent**.',
      media: {
        kind: 'youtube',
        videoId: '_Z15wYTeSN4',
        title: 'Como efetuar a integração com o Portal ImovelWeb',
      },
    },
    {
      id: 'conferir-leads',
      title: 'Confirme o recebimento de imóveis e leads',
      body: 'Após a liberação pelo ImovelWeb, os anúncios são atualizados automaticamente a cada ciclo e os leads entram diretamente no funil da Lumenimob.',
      media: {
        kind: 'image',
        src: '/guides/imovelweb/conferir-leads.webp',
        alt: 'Webhook de recebimento automático de leads do ImovelWeb',
      },
    },
  ],
  troubleshooting: [
    {
      q: 'Código do imóvel não bate com o relatório do ImovelWeb',
      a: 'A Lumenimob envia o código de referência único de cada imóvel. Evite alterar o código manualmente após a primeira sincronização.',
    },
  ],
  keywords: [
    'imovelweb',
    'opennavent',
    'xml',
    'portal',
    'anúncios',
    'integrador',
  ],
  verifiedAt: '2026-12-10',
}
