import Link from 'next/link'

const FAQ_ITEMS = [
  {
    q: 'Como configurar integrações como Banco Inter, Asaas, ZapSign ou SMTP na Lumenimob?',
    a: 'Todas as 13 integrações possuem guias visuais passo a passo acessíveis diretamente nos cards de Configuração e também sem login no nosso Manual de Integrações.',
    link: {
      href: '/manual/integracoes',
      label: 'Acessar Manual de Integrações',
    },
  },
  {
    q: 'Preciso abrir o certificado .crt ou a chave .key do Banco Inter no Bloco de Notas?',
    a: 'Não. Na tela de Cobranças da Lumenimob você pode clicar em "Carregar arquivo (.crt)" e "Carregar arquivo (.key)" diretamente do seu computador. O sistema valida o formato PEM no navegador antes de salvar.',
    link: {
      href: '/manual/integracoes/inter',
      label: 'Ver guia do Banco Inter',
    },
  },
  {
    q: 'Posso enviar o link de um guia para o meu TI ou contador configurar?',
    a: 'Sim. Todas as páginas em /manual/integracoes/[integração] são públicas e não exigem login na plataforma.',
  },
]

export function MarketingFaq() {
  return (
    <section
      id="faq"
      className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)]"
    >
      <div>
        <h2 className="text-xl font-bold tracking-tight">
          Perguntas Frequentes (FAQ)
        </h2>
        <p className="mt-1 text-sm text-[var(--fg-muted)]">
          Dúvidas comuns sobre configuração de integrações na Lumenimob.
        </p>
      </div>
      <div className="divide-y divide-[var(--border)]">
        {FAQ_ITEMS.map((item) => (
          <details key={item.q} className="group py-3.5" open>
            <summary className="cursor-pointer list-none font-medium text-[var(--fg)]">
              {item.q}
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
              {item.a}
            </p>
            {item.link && (
              <Link
                href={item.link.href}
                className="mt-2 inline-block text-xs font-semibold text-[var(--accent-fg)] hover:underline"
              >
                {item.link.label} →
              </Link>
            )}
          </details>
        ))}
      </div>
    </section>
  )
}
