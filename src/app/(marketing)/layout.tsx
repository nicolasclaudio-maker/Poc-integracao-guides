import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { LogoHorizonte } from '@/components/branding/logo-horizonte'
import { ThemeToggle } from '@/components/dashboard/theme-toggle'
import { Button } from '@/components/ui/button'

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--fg)]">
      <header
        className="sticky top-0 z-30 backdrop-blur"
        style={{
          background: 'color-mix(in srgb, var(--surface) 92%, transparent)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <LogoHorizonte orientation="inline" size="sm" />
          </Link>
          <nav className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/settings">
                <ArrowLeft className="h-3.5 w-3.5" />
                Painel (POC)
              </Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href="/manual/integracoes#faq">FAQ</Link>
            </Button>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>

      <footer
        className="mt-auto py-8"
        style={{
          background: 'var(--sidebar-bg)',
          borderTop: '1px solid var(--sidebar-line)',
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <LogoHorizonte orientation="stacked" size="sm" tone="dark-bg" />
          <p
            className="text-xs"
            style={{ color: 'var(--sidebar-fg-muted)' }}
          >
            Lumenimob · Tecnologia Imobiliária — Manual Público de Integrações
          </p>
        </div>
      </footer>
    </div>
  )
}
