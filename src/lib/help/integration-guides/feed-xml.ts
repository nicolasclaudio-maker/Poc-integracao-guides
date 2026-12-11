import type { IntegrationGuide } from './types'

export const feedXmlGuide: IntegrationGuide = {
  slug: 'feed-xml',
  title: 'Feed XML Genérico (Outros Portais e Parceiros)',
  summary:
    'Use a URL pública do Feed XML da Lumenimob para integrar portais regionais, agregadores e sites parceiros.',
  estimatedMinutes: 2,
  tier: 'text',
  prerequisites: [
    'Imóveis marcados com a opção "Publicar em portais" ativa no cadastro.',
  ],
  steps: [
    {
      id: 'copiar-link-feed',
      title: 'Copie o link do Feed XML em Distribuição',
      body: 'Acesse **Distribuição → Feed XML**, escolha o formato compatível com o portal (**VRSync** ou **OpenNavent**) e clique em **Copiar URL**.',
      field: 'feed-xml-url',
      media: {
        kind: 'image',
        src: '/guides/feed-xml/copiar-link-feed.webp',
        alt: 'Tela Distribuição destacando a URL do Feed XML geral',
      },
    },
    {
      id: 'enviar-ao-portal',
      title: 'Cadastre a URL no portal destino',
      body: 'Cole o link no painel de importação do portal parceiro. A Lumenimob atualiza o XML automaticamente sempre que um imóvel é criado, editado ou inativado.',
      media: {
        kind: 'image',
        src: '/guides/feed-xml/enviar-ao-portal.webp',
        alt: 'URLs específicas por portal na tela Distribuição',
      },
    },
  ],
  troubleshooting: [
    {
      q: 'O feed aparece vazio ao abrir no navegador',
      a: 'Confirme se há imóveis com status Ativo e com a flag de publicação em portais habilitada.',
    },
  ],
  keywords: ['feed xml', 'xml', 'portais', 'distribuição', 'vrsync', 'url'],
  verifiedAt: '2026-12-10',
}
