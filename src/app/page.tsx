import Link from 'next/link'
import {
  ArrowRight,
  BookOpen,
  Globe,
  HelpCircle,
  Settings,
  Share2,
} from 'lucide-react'
import { LogoHorizonte } from '@/components/branding/logo-horizonte'
import { ThemeToggle } from '@/components/dashboard/theme-toggle'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const hubs = [
  {
    href: '/dashboard/settings',
    title: 'Configurações',
    description:
      'Cobranças (Inter mTLS e Asaas), Assinatura (ZapSign e D4Sign), Portais, Agenda, E-mail SMTP, Bureau e Webhook.',
    badge: 'Painel',
    icon: Settings,
  },
  {
    href: '/dashboard/distribution',
    title: 'Distribuição',
    description:
      'Feed XML para portais e integração com Facebook e Instagram (Meta) com guias contextuais.',
    badge: 'Painel',
    icon: Share2,
  },
  {
    href: '/dashboard/ajuda',
    title: 'Central de Ajuda',
    description:
      'Busca por palavra-chave e catálogo de guias passo a passo para todas as 13 integrações.',
    badge: 'Ajuda',
    icon: HelpCircle,
  },
  {
    href: '/manual/integracoes',
    title: 'Manual Público',
    description:
      'Páginas abertas sem login para compartilhar com TI, contador ou equipe de suporte.',
    badge: 'Público',
    icon: BookOpen,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* Topbar */}
      <header
        className="sticky top-0 z-30 backdrop-blur"
        style={{
          background: 'color-mix(in srgb, var(--surface) 92%, transparent)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" className="flex min-w-0 items-center gap-2.5">
            <LogoHorizonte orientation="inline" size="sm" />
            <Badge variant="primary" className="hidden whitespace-nowrap sm:inline-flex">
              Guias
            </Badge>
          </Link>
          <nav aria-label="Navegação principal" className="flex shrink-0 items-center gap-2">
            <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
              <Link href="/dashboard/settings">Configurações</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
              <Link href="/dashboard/ajuda">Ajuda</Link>
            </Button>
            <Button variant="outline" size="sm" asChild className="hidden sm:inline-flex">
              <Link href="/manual/integracoes">Manual Público</Link>
            </Button>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 pb-24 sm:px-6">
        {/* Hero Navy/Brass (identidade Lumenimob) */}
        <section
          className="relative overflow-hidden rounded-xl border border-[var(--sidebar-line)] p-6 sm:p-9"
          style={{
            background:
              'linear-gradient(145deg, #10202F 0%, #1C3A52 60%, #10202F 100%)',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <Badge
            variant="outline"
            className="border-white/20 bg-white/10 text-[#F2EDE1]"
          >
            13 integrações guiadas
          </Badge>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#F2EDE1] sm:text-3xl">
            Guias Visuais de Integrações
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#BFD0DA] sm:text-base">
            Configure Banco Inter, Asaas, assinatura digital, portais, agenda e
            SMTP com passo a passo contextual direto nos campos e manual público
            para compartilhar com sua equipe.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/dashboard/settings">
                Abrir Configurações
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/25 bg-white/10 text-[#F2EDE1] hover:bg-white/20 hover:text-white"
            >
              <Link href="/manual/integracoes">
                <Globe className="h-4 w-4" />
                Ver Manual Público
              </Link>
            </Button>
          </div>
        </section>

        {/* Route Cards */}
        <section className="grid gap-4 sm:grid-cols-2">
          {hubs.map((item) => {
            const Icon = item.icon
            return (
              <Link key={item.href} href={item.href} className="group block">
                <Card className="h-full transition hover:shadow-md">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg"
                        style={{
                          background: 'var(--accent-subtle)',
                          color: 'var(--accent-fg)',
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <Badge variant="outline">{item.badge}</Badge>
                    </div>
                    <CardTitle className="pt-2">{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-fg)]">
                      Acessar rota
                      <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </section>
      </main>
    </div>
  )
}
