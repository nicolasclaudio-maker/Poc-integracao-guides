import type { IntegrationGuide } from './types'

export const bureauGuide: IntegrationGuide = {
  slug: 'bureau',
  title: 'Bureau de Crédito (ACIB · SCPC / Boa Vista)',
  summary:
    'Configure as credenciais da ACIB / Sophus (Regional, Usuário da API, Chave da API, Código e Senha do associado) para consultas SCPC direto na análise de ficha.',
  estimatedMinutes: 4,
  tier: 'image',
  prerequisites: [
    'Convênio ativo com a ACIB (SCPC / Boa Vista via Sophus).',
    'Credenciais de homologação ou produção fornecidas pelo suporte da ACIB.',
  ],
  steps: [
    {
      id: 'ambiente-regional-bureau',
      title: 'Selecione o Ambiente e confirme o Código Regional',
      body: 'No card **Bureau de Crédito** (em Configurações → Integrações), escolha **Homologação** ou **Produção** e informe o **Código Regional** fornecido pela ACIB (padrão **6400**).',
      field: 'bureau-regional',
      media: {
        kind: 'image',
        src: '/guides/bureau/ambiente-regional-bureau.webp',
        alt: 'Seleção de ambiente e código regional no card Bureau de Crédito',
      },
    },
    {
      id: 'usuario-chave-api-bureau',
      title: 'Preencha Usuário da API e Chave da API',
      body: 'Informe o **Usuário da API** (sem dois-pontos) e a **Chave da API** recebidos no credenciamento da integração Sophus / ACIB.',
      field: 'bureau-api-key',
      media: {
        kind: 'image',
        src: '/guides/bureau/usuario-chave-api-bureau.webp',
        alt: 'Campos Usuário da API e Chave da API do Bureau ACIB',
      },
    },
    {
      id: 'associado-bureau',
      title: 'Informe Código e Senha do Associado e ative a ACIB',
      body: 'Preencha o **Código do associado** (somente dígitos, até 8 números) e a **Senha do associado**. Marque a ativação e clique em **Salvar**.',
      field: 'bureau-associate-code',
      media: {
        kind: 'image',
        src: '/guides/bureau/associado-bureau.webp',
        alt: 'Campos Código e Senha do associado e botão Salvar Bureau',
      },
      warning:
        'Consultas em ambiente de Produção consomem créditos do seu convênio ACIB. Valide primeiro em Homologação.',
    },
  ],
  troubleshooting: [
    {
      q: 'As credenciais já foram salvas e aparecem em branco',
      a: 'Por segurança, as credenciais ficam ocultas após salvar. Deixe os campos em branco se quiser alterar apenas o ambiente ou ativação, ou preencha os 4 campos para substituí-las.',
    },
    {
      q: 'Erro ao consultar CPF/CNPJ em produção',
      a: 'Confirme se as credenciais informadas pertencem ao ambiente selecionado (Homologação e Produção usam credenciais distintas na ACIB).',
    },
  ],
  keywords: [
    'bureau',
    'crédito',
    'acib',
    'sophus',
    'scpc',
    'boa vista',
    'associado',
    'regional',
    'ficha',
  ],
  verifiedAt: '2026-12-10',
}
