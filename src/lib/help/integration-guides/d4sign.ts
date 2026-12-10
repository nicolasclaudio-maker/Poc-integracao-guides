import type { IntegrationGuide } from './types'

export const d4signGuide: IntegrationGuide = {
  slug: 'd4sign',
  title: 'D4Sign (Assinatura Eletrônica)',
  summary:
    'Encontre o Token API e a CryptKey na D4Sign para assinar contratos e laudos de vistoria direto pela Lumenimob.',
  estimatedMinutes: 4,
  tier: 'video',
  prerequisites: [
    'Conta D4Sign com pelo menos um Cofre criado e acesso à área de Desenvolvedores.',
  ],
  steps: [
    {
      id: 'abrir-desenvolvedores',
      title: 'Acesse Configurações → API / Desenvolvedores',
      body: 'No painel da **D4Sign**, abra o menu **Configurações** e clique em **API** para visualizar suas credenciais de integração.',
    },
    {
      id: 'copiar-token-api',
      title: 'Copie o Token API',
      body: 'Clique no ícone de copiar ao lado de **tokenAPI** e cole no campo **Token API** na Lumenimob.',
      field: 'd4sign-token-api',
    },
    {
      id: 'copiar-crypt-key',
      title: 'Copie a CryptKey de segurança',
      body: 'Na mesma tela da D4Sign, copie a **cryptKey** (chave usada para assinar requisições) e cole no campo **CryptKey** na Lumenimob. Depois, clique em **Salvar**.',
      field: 'd4sign-crypt-key',
      warning:
        'A D4Sign exige tanto o Token API quanto a CryptKey preenchidos; deixar a CryptKey em branco causa erro de autenticação.',
    },
  ],
  troubleshooting: [
    {
      q: 'Erro "Cofre não encontrado"',
      a: 'Crie ao menos um Cofre no painel da D4Sign antes de enviar o primeiro contrato pela Lumenimob.',
    },
  ],
  keywords: [
    'd4sign',
    'cryptkey',
    'token api',
    'assinatura',
    'contrato',
    'cofre',
  ],
  verifiedAt: '2026-12-10',
}
