import type { IntegrationGuide } from './types'

export const smtpGuide: IntegrationGuide = {
  slug: 'smtp',
  title: 'E-mail SMTP Próprio (Google Workspace / Microsoft 365 / Provedor)',
  summary:
    'Envie faturas, avisos e propostas com o domínio da sua imobiliária configurando servidor SMTP e Senha de App.',
  estimatedMinutes: 5,
  tier: 'video',
  prerequisites: [
    'Caixa de e-mail ativa no domínio da imobiliária (ex.: financeiro@suaimobiliaria.com.br).',
    'No Google Workspace ou Gmail, verificação em duas etapas (2FA) habilitada para gerar Senha de App.',
  ],
  steps: [
    {
      id: 'identificar-host-porta',
      title: 'Informe o Servidor SMTP e a Porta',
      body: 'Preencha o **Servidor SMTP** e a **Porta** do seu provedor. Exemplos comuns: Google Workspace usa **smtp.gmail.com** na porta **587** (TLS); Microsoft 365 usa **smtp.office365.com** na porta **587**.',
      field: 'smtp-host',
      media: {
        kind: 'video',
        src: '/guides/smtp/identificar-host-porta.webm',
        poster: '/guides/smtp/identificar-host-porta.jpg',
        alt: 'Preenchendo servidor SMTP e porta 587 na Lumenimob',
      },
    },
    {
      id: 'gerar-senha-de-app',
      title: 'Gere uma Senha de App (Google / Microsoft)',
      body: 'Acesse a página de **Segurança** da sua conta Google/Microsoft, abra **Senhas de app**, crie uma senha chamada **Lumenimob** e copie o código de 16 caracteres gerado.',
      field: 'smtp-pass',
      media: {
        kind: 'video',
        src: '/guides/smtp/gerar-senha-de-app.webm',
        poster: '/guides/smtp/gerar-senha-de-app.jpg',
        alt: 'Verificação em duas etapas na Conta Google para gerar Senha de App',
      },
      warning:
        'A senha normal da sua conta Google não funciona no SMTP. É obrigatório usar uma Senha de App.',
    },
    {
      id: 'preencher-usuario-e-testar',
      title: 'Informe o e-mail remetente e envie um teste',
      body: 'Preencha o **Usuário SMTP** com o endereço completo do remetente, cole a Senha de App no campo **Senha**, salve e clique em **Enviar e-mail de teste**.',
      field: 'smtp-user',
      media: {
        kind: 'video',
        src: '/guides/smtp/preencher-usuario-e-testar.webm',
        poster: '/guides/smtp/preencher-usuario-e-testar.jpg',
        alt: 'Preenchendo usuário, senha de app e salvando SMTP na Lumenimob',
      },
    },
  ],
  troubleshooting: [
    {
      q: 'Erro "535 Authentication Failed" no Gmail / Google Workspace',
      a: 'Esse código indica que foi usada a senha comum da conta em vez de uma Senha de App, ou que a verificação em 2 etapas não está ativada.',
    },
    {
      q: 'Timeout na porta 465 ou 587',
      a: 'Teste a porta 587 com STARTTLS habilitado. Alguns provedores bloqueiam a porta 25 por padrão.',
    },
  ],
  keywords: [
    'smtp',
    'email',
    'e-mail',
    'senha de app',
    'google workspace',
    'gmail',
    'office 365',
    'porta 587',
  ],
  verifiedAt: '2026-12-10',
}
