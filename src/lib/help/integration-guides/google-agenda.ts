import type { IntegrationGuide } from './types'

export const googleAgendaGuide: IntegrationGuide = {
  slug: 'google-agenda',
  title: 'Google Agenda (Sincronização de Visitas)',
  summary:
    'Autorize sua conta Google via OAuth para sincronizar visitas agendadas, lembretes de corretores e bloqueios de horário.',
  estimatedMinutes: 2,
  tier: 'image',
  prerequisites: [
    'Conta Google ou Google Workspace ativa para o corretor ou imobiliária.',
  ],
  steps: [
    {
      id: 'iniciar-conexao-google',
      title: 'Clique em Conectar com Google na aba Agenda',
      body: 'Acesse **Configurações → Agenda** e clique em **Conectar Google Agenda**. Uma janela oficial de login do Google será aberta.',
      field: 'google-calendar-oauth',
      media: {
        kind: 'image',
        src: '/guides/google-agenda/iniciar-conexao-google.webp',
        alt: 'Botão Conectar Google Agenda na aba Agenda da Lumenimob',
      },
    },
    {
      id: 'conceder-permissao-agenda',
      title: 'Selecione a conta e aceite a permissão de eventos',
      body: 'Escolha o e-mail corporativo desejado e marque a caixa de permissão para **gerenciar eventos da agenda**. Depois, clique em **Continuar**.',
      media: {
        kind: 'youtube',
        videoId: '5uByb61kris',
        title:
          'Usando o Google Agenda e habilitando credenciais para acesso ao Google Calendar API',
      },
    },
    {
      id: 'escolher-calendario',
      title: 'Selecione o calendário padrão de visitas',
      body: 'De volta à Lumenimob, escolha qual calendário receberá as visitas (por padrão, **Principal**) e clique em **Salvar**.',
      media: {
        kind: 'image',
        src: '/guides/google-agenda/escolher-calendario.webp',
        alt: 'Google Agenda conectado e link iCal na aba Agenda',
      },
    },
  ],
  troubleshooting: [
    {
      q: 'O botão mostra "Desconectado" após alguns dias',
      a: 'Isso ocorre quando a senha da conta Google é alterada ou o acesso de apps terceiros é revogado. Basta clicar em Reconectar Google Agenda.',
    },
  ],
  keywords: [
    'google agenda',
    'google calendar',
    'visitas',
    'oauth',
    'agenda',
    'corretor',
  ],
  verifiedAt: '2026-12-10',
}
