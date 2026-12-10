'use client'

import * as React from 'react'
import { CheckCircle2, CreditCard, LockKeyhole } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  GuideFieldHint,
  IntegrationGuideButton,
} from '@/components/help/integration-guide'

export function BureauIntegrationCard() {
  const [environment, setEnvironment] = React.useState<
    'homologation' | 'production'
  >('homologation')
  const [regionalCode, setRegionalCode] = React.useState('6400')
  const [apiUsername, setApiUsername] = React.useState('')
  const [apiKey, setApiKey] = React.useState('')
  const [associateCode, setAssociateCode] = React.useState('')
  const [associatePassword, setAssociatePassword] = React.useState('')
  const [active, setActive] = React.useState(false)
  const [saved, setSaved] = React.useState(false)

  const handleSave = () => {
    setSaved(true)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-[var(--accent)]" />
              Bureau de Crédito
            </CardTitle>
            <CardDescription>
              A análise manual permanece disponível; a ACIB é configurada por
              empresa.
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={active && saved ? 'success' : 'secondary'}>
              {active && saved ? 'ACIB ativa' : 'Somente manual'}
            </Badge>
            <IntegrationGuideButton slug="bureau" />
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/60 p-3 text-sm">
          <p className="flex items-center gap-2 font-medium">
            <LockKeyhole className="h-4 w-4 text-[var(--accent)]" />
            ACIB · Integração SCPC / Boa Vista
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Ambiente selecionado:{' '}
            {environment === 'production' ? 'Produção' : 'Homologação'} ·
            Produto: SCPC Básico (391) · Credenciais:{' '}
            {saved && apiUsername ? 'configuradas (simulado)' : 'não configuradas'}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="bureau-env" className="text-sm font-medium">
              Ambiente
            </label>
            <select
              id="bureau-env"
              className="flex h-9 w-full rounded-md border-[1.5px] border-input bg-card px-3 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25"
              value={environment}
              onChange={(e) => {
                setEnvironment(e.target.value as 'homologation' | 'production')
                setSaved(false)
              }}
            >
              <option value="homologation">Homologação</option>
              <option value="production">Produção</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="bureau-regional" className="text-sm font-medium">
                Regional
              </label>
              <GuideFieldHint slug="bureau" field="bureau-regional" />
            </div>
            <Input
              id="bureau-regional"
              value={regionalCode}
              maxLength={8}
              inputMode="numeric"
              onChange={(e) => {
                setRegionalCode(e.target.value)
                setSaved(false)
              }}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="bureau-api-username" className="text-sm font-medium">
              Usuário da API
            </label>
            <Input
              id="bureau-api-username"
              value={apiUsername}
              onChange={(e) => {
                setApiUsername(e.target.value)
                setSaved(false)
              }}
              placeholder="Usuário fornecido pela ACIB"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="bureau-api-key" className="text-sm font-medium">
                Chave da API
              </label>
              <GuideFieldHint slug="bureau" field="bureau-api-key" />
            </div>
            <Input
              id="bureau-api-key"
              type="password"
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value)
                setSaved(false)
              }}
              placeholder="Chave da API Sophus / ACIB"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="bureau-associate-code"
                className="text-sm font-medium"
              >
                Código do associado
              </label>
              <GuideFieldHint slug="bureau" field="bureau-associate-code" />
            </div>
            <Input
              id="bureau-associate-code"
              value={associateCode}
              maxLength={8}
              inputMode="numeric"
              onChange={(e) => {
                setAssociateCode(e.target.value)
                setSaved(false)
              }}
              placeholder="Somente números (até 8 dígitos)"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="bureau-associate-password"
              className="text-sm font-medium"
            >
              Senha do associado
            </label>
            <Input
              id="bureau-associate-password"
              type="password"
              value={associatePassword}
              maxLength={80}
              onChange={(e) => {
                setAssociatePassword(e.target.value)
                setSaved(false)
              }}
              placeholder="Senha do associado ACIB"
            />
          </div>
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => {
              setActive(e.target.checked)
              setSaved(false)
            }}
          />
          <span>Ativar consulta ACIB na análise cadastral</span>
        </label>
      </CardContent>

      <CardFooter>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          {saved ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
              Configuração da ACIB salva na sessão local.
            </>
          ) : (
            'Nenhuma credencial é enviada para servidores externos nesta POC.'
          )}
        </span>
        <Button type="button" size="sm" onClick={handleSave}>
          Salvar Bureau
        </Button>
      </CardFooter>
    </Card>
  )
}
