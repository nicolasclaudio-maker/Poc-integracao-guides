import type { IntegrationGuide } from './types'

export const interGuide: IntegrationGuide = {
  slug: 'inter',
  title: 'Banco Inter (Boletos e Pix com mTLS)',
  summary:
    'Crie uma aplicação no Internet Banking Empresas do Banco Inter, gere o par de certificado (.crt) e chave privada (.key) e configure o webhook na Lumenimob.',
  estimatedMinutes: 8,
  tier: 'video',
  prerequisites: [
    'Conta Digital PJ ativa no Banco Inter com perfil Administrador.',
    'Acesso ao Internet Banking Empresas no computador (o aplicativo celular é usado apenas para aprovar o i-Safe).',
  ],
  steps: [
    {
      id: 'abrir-aplicacoes',
      title: 'Acesse Soluções para sua empresa → Aplicações',
      body: 'Entre no **Internet Banking Empresas do Banco Inter**, abra o menu **Soluções para sua empresa** e clique em **Aplicações**. Em seguida, clique em **Nova aplicação**.',
      media: {
        kind: 'youtube',
        videoId: '_vS7PiOl9NI',
        title:
          'Portal do desenvolvedor: como criar uma integração Inter Empresas | Banco Inter',
      },
    },
    {
      id: 'definir-permissoes',
      title: 'Dê um nome e marque as permissões de Cobrança',
      body: 'Informe um nome identificável como **Lumenimob Cobranças** e habilite as permissões de **Emissão e consulta de boletos**, **Cancelamento de boletos** e **Webhook de cobrança**. Aprove a criação no **i-Safe**.',
      media: {
        kind: 'youtube',
        videoId: '_vS7PiOl9NI',
        title:
          'Portal do desenvolvedor: como criar uma integração Inter Empresas | Banco Inter',
      },
      warning:
        'Sem as permissões de emissão e leitura de boletos, a Lumenimob retornará erro 403 ao tentar gerar faturas.',
    },
    {
      id: 'baixar-certificado',
      title: 'Baixe o pacote ZIP com Certificado (.crt) e Chave (.key)',
      body: 'Logo após criar a aplicação, clique em **Baixar chave e certificado**. Descompacte o arquivo `.zip` em uma pasta segura — ele contém dois arquivos: um `.crt` (certificado) e um `.key` (chave privada).',
      field: 'inter-certificate',
      media: {
        kind: 'youtube',
        videoId: '_vS7PiOl9NI',
        title:
          'Portal do desenvolvedor: como criar uma integração Inter Empresas | Banco Inter',
      },
      warning:
        'Guarde o arquivo .key em local seguro. Se perdê-lo, será necessário gerar uma nova aplicação no Inter.',
    },
    {
      id: 'carregar-crt-key',
      title: 'Carregue o Certificado (.crt) e a Chave Privada (.key)',
      body: 'Na Lumenimob, use o botão **Carregar arquivo (.crt)** no campo Certificado e **Carregar arquivo (.key)** no campo Chave Privada. Não é necessário abrir os arquivos no Bloco de Notas.',
      field: 'inter-private-key',
      media: {
        kind: 'video',
        src: '/guides/inter/carregar-crt-key.webm',
        poster: '/guides/inter/carregar-crt-key.jpg',
        alt: 'Carregando certificado .crt e chave privada .key na Lumenimob',
      },
    },
    {
      id: 'copiar-client-id-secret',
      title: 'Copie o Client ID e o Client Secret',
      body: 'Na tela de detalhes da aplicação criada no Inter, clique em **Copiar** ao lado de **Client ID** e **Client Secret**, selecione o **Ambiente** (Sandbox ou Produção) e cole cada valor na Lumenimob.',
      field: 'inter-client-id',
      media: {
        kind: 'youtube',
        videoId: '_vS7PiOl9NI',
        title:
          'Portal do desenvolvedor: como criar uma integração Inter Empresas | Banco Inter',
      },
    },
    {
      id: 'configurar-webhook-inter',
      title: 'Cadastre a URL de Webhook e salve as configurações',
      body: 'Copie a URL **/api/inter/webhook** exibida na Lumenimob, cadastre-a na tela de **Webhook** da aplicação no Internet Banking Empresas e clique em **Salvar Configurações**.',
      field: 'inter-webhook',
      media: {
        kind: 'video',
        src: '/guides/inter/configurar-webhook-inter.webm',
        poster: '/guides/inter/configurar-webhook-inter.jpg',
        alt: 'Copiando URL de webhook do Banco Inter e salvando configurações',
      },
    },
  ],
  troubleshooting: [
    {
      q: 'Recebi aviso de "Chave privada colada no campo de certificado"',
      a: 'Os dois arquivos do ZIP do Inter são parecidos. Verifique a extensão: o arquivo .crt vai em Certificado e o arquivo .key vai em Chave Privada.',
    },
    {
      q: 'Erro 401 ou 403 ao emitir boleto ou Pix',
      a: 'Confirme se o Ambiente (Sandbox/Produção), o Client ID e o Client Secret pertencem à mesma aplicação do certificado enviado e se as permissões de Cobrança foram marcadas.',
    },
    {
      q: 'O certificado expirou após 1 ano',
      a: 'O Banco Inter renova certificados anualmente. Gere uma nova versão na tela de Aplicações do Inter e substitua ambos os arquivos (.crt e .key) na Lumenimob.',
    },
  ],
  keywords: [
    'banco inter',
    'inter',
    'mtls',
    'certificado',
    'chave privada',
    'crt',
    'key',
    'pem',
    'boleto',
    'pix',
    'client id',
    'client secret',
  ],
  verifiedAt: '2026-12-10',
}
