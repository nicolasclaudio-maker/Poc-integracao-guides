import {
  INTEGRATION_GUIDES,
  type GuideSlug,
  type IntegrationGuide,
} from '@/lib/help/integration-guides'

export interface ManualArticle {
  id: string
  category: 'Primeiros Passos' | 'Financeiro' | 'Contratos' | 'Integrações'
  title: string
  summary: string
  keywords: string[]
  guideSlug?: GuideSlug
  estimatedMinutes?: number
}

const BASE_ARTICLES: ManualArticle[] = [
  {
    id: 'cadastro-imoveis',
    category: 'Primeiros Passos',
    title: 'Como cadastrar seu primeiro imóvel e publicar no site',
    summary:
      'Preencha endereço, fotos, valores e ative a publicação para portais em menos de 3 minutos.',
    keywords: ['imovel', 'cadastro', 'fotos', 'publicacao', 'site'],
  },
  {
    id: 'repasses-proprietarios',
    category: 'Financeiro',
    title: 'Fechamento de repasses para proprietários',
    summary:
      'Entenda como a Lumenimob calcula taxa de administração, descontos e gera o extrato de repasse.',
    keywords: ['repasse', 'proprietario', 'aluguel', 'extrato', 'financeiro'],
  },
  {
    id: 'modelos-contrato',
    category: 'Contratos',
    title: 'Personalizando modelos de contrato com variáveis automáticas',
    summary:
      'Use variáveis dinâmicas de locatário, imóvel e garantia para gerar contratos sem retrabalho.',
    keywords: ['contrato', 'modelo', 'variaveis', 'locacao', 'vistoria'],
  },
]

function guideToArticle(guide: IntegrationGuide): ManualArticle {
  return {
    id: `guide-${guide.slug}`,
    category: 'Integrações',
    title: guide.title,
    summary: guide.summary,
    keywords: [
      ...guide.keywords,
      ...guide.steps.map((s) => `${s.title} ${s.body}`),
    ],
    guideSlug: guide.slug,
    estimatedMinutes: guide.estimatedMinutes,
  }
}

export const MANUAL_ARTICLES: ManualArticle[] = [
  ...BASE_ARTICLES,
  ...INTEGRATION_GUIDES.map(guideToArticle),
]

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function filterManualArticles(query: string): ManualArticle[] {
  const q = normalize(query.trim())
  if (!q) return MANUAL_ARTICLES
  return MANUAL_ARTICLES.filter((article) => {
    const haystack = normalize(
      [article.title, article.summary, article.category, ...article.keywords].join(
        ' ',
      ),
    )
    return haystack.includes(q)
  })
}
