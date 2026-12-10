'use client'

import * as React from 'react'
import { useSearchParams } from 'next/navigation'
import {
  AlertCircle,
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Copy,
  DollarSign,
  FileSignature,
  Mail,
  Save,
  Settings2,
  Share2,
  Upload,
  Webhook,
} from 'lucide-react'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  GuideFieldHint,
  IntegrationGuideButton,
} from '@/components/help/integration-guide'
import { BureauIntegrationCard } from '@/components/settings/bureau-integration-card'
import type { GuideSlug } from '@/lib/help/integration-guides'
import {
  MAX_PEM_FILE_BYTES,
  detectPem,
  getPemMismatchWarning,
} from '@/lib/help/pem'

type SettingsTab =
  | 'cobrancas'
  | 'assinatura'
  | 'integracoes'
  | 'agenda'
  | 'email'
  | 'avancado'

const VALID_TABS: SettingsTab[] = [
  'cobrancas',
  'assinatura',
  'integracoes',
  'agenda',
  'email',
  'avancado',
]

const SELECT_CLASS =
  'flex h-9 w-full rounded-md border-[1.5px] border-input bg-card px-3 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25'

const MOCK_ORIGIN = 'https://app.lumenimob.com.br'
const MOCK_COMPANY_ID = 'demo-imob'

interface PortalSpec {
  key: string
  name: string
  description: string
  guideSlug: GuideSlug
  leadWebhook: string | null
  leadHint: string | null
  required: string[]
  fields: {
    id: string
    label: string
    placeholder: string
    hint?: string
    guideField?: string
  }[]
}

const PORTALS: PortalSpec[] = [
  {
    key: 'zap',
    name: 'ZAP Imóveis',
    description: 'Feed XML + recebimento de leads via Canal Pro.',
    guideSlug: 'canal-pro',
    leadWebhook: '/api/leads/grupozap',
    leadHint: 'Cadastre esta URL no Canal Pro → Configurações → Integração de Leads.',
    required: ['client_code'],
    fields: [
      { id: 'client_code', label: 'Código do Cliente no Canal Pro *', placeholder: 'Ex: 12345', hint: 'Canal Pro → Configurações → Integração de Anúncios', guideField: 'canal-pro-feed-url' },
      { id: 'contact_email', label: 'E-mail de Contato', placeholder: 'contato@imobiliaria.com', hint: 'Será exibido nos anúncios' },
      { id: 'plan_type', label: 'Tipo de Plano', placeholder: 'Ex: Destaque, Premium, Padrão' },
    ],
  },
  {
    key: 'vivareal',
    name: 'VivaReal',
    description: 'Mesmo Canal Pro do ZAP. Feed e leads compartilhados.',
    guideSlug: 'canal-pro',
    leadWebhook: '/api/leads/grupozap',
    leadHint: 'Usa o mesmo webhook do ZAP (Canal Pro).',
    required: ['client_code'],
    fields: [
      { id: 'client_code', label: 'Código do Cliente no Canal Pro *', placeholder: 'Mesmo código do ZAP', hint: 'Se já configurou o ZAP, pode usar o mesmo código', guideField: 'canal-pro-feed-url' },
    ],
  },
  {
    key: 'imovelweb',
    name: 'ImovelWeb',
    description: 'Feed XML + leads via API do ImovelWeb.',
    guideSlug: 'imovelweb',
    leadWebhook: '/api/leads/ingest',
    leadHint: 'Solicite ao ImovelWeb a configuração do envio de leads para esta URL.',
    required: ['client_code', 'contact_email'],
    fields: [
      { id: 'client_code', label: 'Código Registrado no Portal *', placeholder: 'Exatamente como fornecido', hint: 'Erro neste código impede a integração', guideField: 'imovelweb-feed-url' },
      { id: 'contact_email', label: 'E-mail cadastrado no ImovelWeb *', placeholder: 'email@imobiliaria.com' },
      { id: 'cpf_cnpj', label: 'CPF/CNPJ cadastrado', placeholder: 'Mesmo da conta no portal' },
      { id: 'max_ads', label: 'Nº de Anúncios do Plano', placeholder: 'Ex: 50, 100, 500' },
    ],
  },
  {
    key: 'olx',
    name: 'OLX',
    description: 'Feed XML + leads via webhook da OLX.',
    guideSlug: 'canal-pro',
    leadWebhook: '/api/leads/olx',
    leadHint: 'Cadastre esta URL no painel OLX → Integração de Leads.',
    required: ['client_code'],
    fields: [
      { id: 'client_code', label: 'Código do Cliente no Canal Pro *', placeholder: 'Ex: 12345', guideField: 'canal-pro-feed-url' },
      { id: 'contact_email', label: 'E-mail da Conta OLX Pro', placeholder: 'email@imobiliaria.com' },
      { id: 'contact_phone', label: 'Telefone (exibido nos anúncios)', placeholder: '(11) 99999-9999' },
    ],
  },
  {
    key: 'facebook',
    name: 'Facebook Marketplace',
    description: 'Catálogo de imóveis + leads via Facebook Lead Ads.',
    guideSlug: 'meta',
    leadWebhook: '/api/leads/facebook',
    leadHint: 'Configure o webhook no Facebook App → Webhooks → Leadgen.',
    required: ['page_id'],
    fields: [
      { id: 'page_id', label: 'Page ID *', placeholder: 'ID numérico da página', hint: 'Configurações da Página → Transparência → ID da página', guideField: 'meta-page-id' },
      { id: 'catalog_id', label: 'Catalog ID', placeholder: 'ID do catálogo de imóveis', hint: 'Business Manager → Catálogos', guideField: 'meta-catalog-id' },
      { id: 'access_token', label: 'Access Token (Lead Ads)', placeholder: 'Token de acesso permanente', guideField: 'meta-access-token' },
      { id: 'verify_token', label: 'Verify Token (Lead Ads)', placeholder: 'Token de verificação do webhook' },
      { id: 'pixel_id', label: 'Pixel ID (opcional)', placeholder: 'Para rastreamento de conversões' },
    ],
  },
  {
    key: 'instagram',
    name: 'Instagram Shopping',
    description: 'Vinculado ao catálogo do Facebook.',
    guideSlug: 'meta',
    leadWebhook: null,
    leadHint: null,
    required: ['account_id'],
    fields: [
      { id: 'account_id', label: 'ID da Conta Comercial *', placeholder: 'ID do Instagram Business', guideField: 'meta-page-id' },
      { id: 'catalog_id', label: 'Catalog ID (mesmo do Facebook)', placeholder: 'Catálogo vinculado ao Instagram Shopping', guideField: 'meta-catalog-id' },
    ],
  },
  {
    key: 'whatsapp',
    name: 'WhatsApp Business',
    description: 'Número e mensagem padrão para contato com leads.',
    guideSlug: 'whatsapp',
    leadWebhook: null,
    leadHint: null,
    required: ['phone'],
    fields: [
      { id: 'phone', label: 'Número do WhatsApp *', placeholder: '5511999999999', hint: 'Formato internacional sem + (ex: 5511999999999)', guideField: 'whatsapp-phone' },
      { id: 'default_message', label: 'Mensagem Padrão', placeholder: 'Olá {nome}, tudo bem? Sou da {empresa}...', hint: 'Use {nome} para o lead e {empresa} para sua imobiliária', guideField: 'whatsapp-default-message' },
    ],
  },
]

function SettingsContent({
  initialTab,
  initialBilling,
  initialSignature,
}: {
  initialTab: SettingsTab
  initialBilling: 'manual' | 'inter' | 'asaas'
  initialSignature: '' | 'zapsign' | 'd4sign' | 'clicksign'
}) {
  const [activeTab, setActiveTab] = React.useState<SettingsTab>(initialTab)
  const [paymentProvider, setPaymentProvider] = React.useState<
    'manual' | 'inter' | 'asaas'
  >(initialBilling)
  const [signatureProvider, setSignatureProvider] = React.useState<
    '' | 'zapsign' | 'd4sign' | 'clicksign'
  >(initialSignature)
  const [resetNonce, setResetNonce] = React.useState(0)
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null)

  // Inter state (campos reais do imobsaas: env, client_id, client_secret, cert, cert_key)
  const [interEnv, setInterEnv] = React.useState<'sandbox' | 'production'>('sandbox')
  const [interClientId, setInterClientId] = React.useState('')
  const [interClientSecret, setInterClientSecret] = React.useState('')
  const [interCert, setInterCert] = React.useState('')
  const [interKey, setInterKey] = React.useState('')
  const [interCertError, setInterCertError] = React.useState<string | null>(null)
  const [interKeyError, setInterKeyError] = React.useState<string | null>(null)
  const [interFieldErrors, setInterFieldErrors] = React.useState<
    Record<string, string>
  >({})
  const [interSaved, setInterSaved] = React.useState(false)
  const certInputRef = React.useRef<HTMLInputElement>(null)
  const keyInputRef = React.useRef<HTMLInputElement>(null)

  // Asaas state (campos reais do imobsaas: env, api_key)
  const [asaasEnv, setAsaasEnv] = React.useState<'sandbox' | 'production'>('sandbox')
  const [asaasApiKey, setAsaasApiKey] = React.useState('')
  const [asaasError, setAsaasError] = React.useState<string | null>(null)
  const [asaasSaved, setAsaasSaved] = React.useState(false)

  // Signature state (campos reais do imobsaas: provider, env, api_key, api_secret)
  const [signatureEnv, setSignatureEnv] = React.useState<'sandbox' | 'production'>('sandbox')
  const [signatureApiKey, setSignatureApiKey] = React.useState('')
  const [signatureApiSecret, setSignatureApiSecret] = React.useState('')
  const [signatureErrors, setSignatureErrors] = React.useState<
    Record<string, string>
  >({})
  const [signatureSaved, setSignatureSaved] = React.useState(false)

  // Portals state (7 portais reais + modal)
  const [portalModalKey, setPortalModalKey] = React.useState<string | null>(null)
  const [portalConfigs, setPortalConfigs] = React.useState<
    Record<string, { active: boolean; values: Record<string, string> }>
  >({
    zap: { active: true, values: { client_code: '12345' } },
  })
  const [portalDraft, setPortalDraft] = React.useState<Record<string, string>>({})
  const [portalErrors, setPortalErrors] = React.useState<Record<string, string>>({})

  // Agenda (iCal + Google Agenda)
  const [googleConnected, setGoogleConnected] = React.useState(false)

  // SMTP (6 campos reais do imobsaas)
  const [smtpHost, setSmtpHost] = React.useState('')
  const [smtpPort, setSmtpPort] = React.useState('587')
  const [smtpUser, setSmtpUser] = React.useState('')
  const [smtpPass, setSmtpPass] = React.useState('')
  const [smtpFromEmail, setSmtpFromEmail] = React.useState('')
  const [smtpFromName, setSmtpFromName] = React.useState('')
  const [smtpErrors, setSmtpErrors] = React.useState<Record<string, string>>({})
  const [smtpSaved, setSmtpSaved] = React.useState(false)

  // Webhook Externo (Avançado)
  const [webhookUrl, setWebhookUrl] = React.useState('')
  const [webhookSecret, setWebhookSecret] = React.useState('')
  const [webhookError, setWebhookError] = React.useState<string | null>(null)
  const [webhookSaved, setWebhookSaved] = React.useState(false)

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Ignore in headless environments
    }
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 1800)
  }

  const resetAllForms = React.useCallback(() => {
    setInterEnv('sandbox')
    setInterClientId('')
    setInterClientSecret('')
    setInterCert('')
    setInterKey('')
    setInterCertError(null)
    setInterKeyError(null)
    setInterFieldErrors({})
    setInterSaved(false)
    setAsaasEnv('sandbox')
    setAsaasApiKey('')
    setAsaasError(null)
    setAsaasSaved(false)
    setSignatureEnv('sandbox')
    setSignatureApiKey('')
    setSignatureApiSecret('')
    setSignatureErrors({})
    setSignatureSaved(false)
    setPortalConfigs({ zap: { active: true, values: { client_code: '12345' } } })
    setPortalModalKey(null)
    setPortalErrors({})
    setGoogleConnected(false)
    setSmtpHost('')
    setSmtpPort('587')
    setSmtpUser('')
    setSmtpPass('')
    setSmtpFromEmail('')
    setSmtpFromName('')
    setSmtpErrors({})
    setSmtpSaved(false)
    setWebhookUrl('')
    setWebhookSecret('')
    setWebhookError(null)
    setWebhookSaved(false)
    setResetNonce((n) => n + 1)
  }, [])

  React.useEffect(() => {
    const onReset = () => resetAllForms()
    const onScenario = (event: Event) => {
      const detail = (
        event as CustomEvent<{
          tab?: SettingsTab
          billing?: 'manual' | 'inter' | 'asaas'
          signature?: '' | 'zapsign' | 'd4sign' | 'clicksign'
        }>
      ).detail
      if (detail?.tab && VALID_TABS.includes(detail.tab)) {
        setActiveTab(detail.tab)
      }
      if (detail?.billing) setPaymentProvider(detail.billing)
      if (detail?.signature !== undefined) setSignatureProvider(detail.signature)
    }
    window.addEventListener('poc-reset-forms', onReset)
    window.addEventListener('poc-select-scenario', onScenario)
    return () => {
      window.removeEventListener('poc-reset-forms', onReset)
      window.removeEventListener('poc-select-scenario', onScenario)
    }
  }, [resetAllForms])

  const handlePemUpload = async (
    file: File | undefined,
    target: 'certificate' | 'private-key',
  ) => {
    if (!file) return
    const setError =
      target === 'certificate' ? setInterCertError : setInterKeyError
    const setValue = target === 'certificate' ? setInterCert : setInterKey

    if (file.size > MAX_PEM_FILE_BYTES) {
      setError(
        'Arquivo excede o limite de 32 KB. Verifique se selecionou um arquivo .crt ou .key válido.',
      )
      return
    }
    setError(null)
    const content = await file.text()
    setValue(content)
    setInterSaved(false)
  }

  const certWarning = getPemMismatchWarning(interCert, 'certificate')
  const keyWarning = getPemMismatchWarning(interKey, 'private-key')
  const certKind = detectPem(interCert)
  const keyKind = detectPem(interKey)

  const activePortal = PORTALS.find((p) => p.key === portalModalKey) ?? null

  const openPortalModal = (key: string) => {
    setPortalDraft({ ...(portalConfigs[key]?.values ?? {}) })
    setPortalErrors({})
    setPortalModalKey(key)
  }

  const savePortalModal = () => {
    if (!activePortal) return
    const nextErrors: Record<string, string> = {}
    for (const reqField of activePortal.required) {
      if (!portalDraft[reqField]?.trim()) {
        nextErrors[reqField] = 'Campo obrigatório para ativar o portal.'
      }
    }
    if (Object.keys(nextErrors).length > 0) {
      setPortalErrors(nextErrors)
      return
    }
    setPortalErrors({})
    setPortalConfigs((prev) => ({
      ...prev,
      [activePortal.key]: { active: true, values: { ...portalDraft } },
    }))
    setPortalModalKey(null)
  }

  const billingConfigured =
    (paymentProvider === 'inter' && interSaved) ||
    (paymentProvider === 'asaas' && asaasSaved)

  const signatureGuideSlug: GuideSlug =
    signatureProvider === 'd4sign' ? 'd4sign' : 'zapsign'

  return (
    <div className="space-y-6 pb-20">
      <span className="sr-only" role="status" aria-live="polite">
        {copiedKey ? 'URL copiada para a área de transferência.' : ''}
      </span>
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Configurações</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Gerencie cobranças, assinatura eletrônica, bureau, portais, agenda,
          e-mail SMTP e webhooks da sua imobiliária.
        </p>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(value) => setActiveTab(value as SettingsTab)}
      >
        <TabsList>
          <TabsTrigger value="cobrancas">
            <DollarSign className="h-4 w-4" />
            Cobranças
          </TabsTrigger>
          <TabsTrigger value="assinatura">
            <FileSignature className="h-4 w-4" />
            Assinatura
          </TabsTrigger>
          <TabsTrigger value="integracoes">
            <Share2 className="h-4 w-4" />
            Integrações
          </TabsTrigger>
          <TabsTrigger value="agenda">
            <CalendarDays className="h-4 w-4" />
            Agenda
          </TabsTrigger>
          <TabsTrigger value="email">
            <Mail className="h-4 w-4" />
            E-mail
          </TabsTrigger>
          <TabsTrigger value="avancado">
            <Webhook className="h-4 w-4" />
            Avançado
          </TabsTrigger>
        </TabsList>

        {/* ── TAB 1: COBRANÇAS (Manual / Asaas / Inter) ────────── */}
        <TabsContent value="cobrancas" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <CardTitle>Cobranças e Recebimentos</CardTitle>
                  <CardDescription>
                    Escolha o meio de cobrança integrado da sua imobiliária.
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  {paymentProvider !== 'manual' && (
                    <IntegrationGuideButton
                      slug={paymentProvider === 'asaas' ? 'asaas' : 'inter'}
                    />
                  )}
                  <Badge
                    variant={
                      billingConfigured
                        ? 'success'
                        : paymentProvider !== 'manual'
                          ? 'warning'
                          : 'secondary'
                    }
                  >
                    {billingConfigured
                      ? 'Configurado'
                      : paymentProvider !== 'manual'
                        ? 'Pendente credenciais'
                        : 'Manual'}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="payment-provider"
                  className="text-sm font-medium"
                >
                  Meio de cobrança
                </label>
                <select
                  id="payment-provider"
                  className={SELECT_CLASS}
                  value={paymentProvider}
                  onChange={(e) =>
                    setPaymentProvider(
                      e.target.value as 'manual' | 'inter' | 'asaas',
                    )
                  }
                >
                  <option value="manual">Nenhum (controle manual)</option>
                  <option value="asaas">
                    Asaas (Boleto, PIX, Cartão e Repasses)
                  </option>
                  <option value="inter">
                    Banco Inter (Boleto e PIX via conta PJ)
                  </option>
                </select>
              </div>

              {paymentProvider === 'inter' && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <Badge variant="secondary">Boleto PJ Inter</Badge>
                  <Badge variant="secondary">PIX imediato com QR Code</Badge>
                  <Badge variant="secondary">Autenticação mTLS</Badge>
                </div>
              )}

              {paymentProvider === 'asaas' && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <Badge variant="secondary">Boleto com registro</Badge>
                  <Badge variant="secondary">PIX dinâmico com baixa</Badge>
                  <Badge variant="secondary">Cartão de crédito</Badge>
                  <Badge variant="secondary">
                    Repasse automático a proprietários
                  </Badge>
                </div>
              )}

              {paymentProvider === 'manual' && (
                <div className="rounded-lg border border-dashed border-[var(--border)] bg-[var(--bg-subtle)]/50 p-4 text-xs text-muted-foreground">
                  <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    Sem meio de cobrança integrada configurado
                  </p>
                  <p className="mt-1.5 leading-relaxed">
                    Selecione <strong>Banco Inter</strong> ou{' '}
                    <strong>Asaas</strong> acima para configurar emissão
                    automática de boletos e PIX com baixa via webhook.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {paymentProvider === 'inter' && (
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <CardTitle>Banco Inter — Credenciais</CardTitle>
                    <CardDescription>
                      Gere o certificado mTLS e as credenciais no Internet
                      Banking Empresas do Inter.
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={interSaved ? 'success' : 'secondary'}>
                      {interSaved ? 'Salvo (simulado)' : 'Não salvo'}
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault()
                  const errs: Record<string, string> = {}
                  if (!interClientId.trim())
                    errs.clientId = 'Informe o Client ID da aplicação Inter.'
                  if (!interClientSecret.trim())
                    errs.clientSecret = 'Informe o Client Secret da aplicação Inter.'
                  if (!interCert.trim())
                    errs.cert = 'Carregue ou cole o certificado (.crt) em formato PEM.'
                  if (!interKey.trim())
                    errs.key = 'Carregue ou cole a chave privada (.key) em formato PEM.'
                  if (
                    Object.keys(errs).length > 0 ||
                    interCertError ||
                    interKeyError ||
                    certWarning ||
                    keyWarning
                  ) {
                    setInterFieldErrors(errs)
                    setInterSaved(false)
                    return
                  }
                  setInterFieldErrors({})
                  setInterSaved(true)
                }}
              >
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="inter-env" className="text-sm font-medium">
                        Ambiente
                      </label>
                      <select
                        id="inter-env"
                        className={SELECT_CLASS}
                        value={interEnv}
                        onChange={(e) => {
                          setInterEnv(e.target.value as 'sandbox' | 'production')
                          setInterSaved(false)
                        }}
                      >
                        <option value="sandbox">Sandbox (Testes)</option>
                        <option value="production">Produção</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="inter-client-id"
                          className="text-sm font-medium"
                        >
                          Client ID
                        </label>
                        <GuideFieldHint slug="inter" field="inter-client-id" />
                      </div>
                      <Input
                        id="inter-client-id"
                        required
                        aria-required="true"
                        value={interClientId}
                        onChange={(e) => {
                          setInterClientId(e.target.value)
                          setInterFieldErrors((prev) => ({ ...prev, clientId: '' }))
                          setInterSaved(false)
                        }}
                        error={interFieldErrors.clientId}
                        placeholder="Client ID"
                      />
                    </div>

                    <div className="space-y-1.5 md:col-span-2">
                      <label
                        htmlFor="inter-client-secret"
                        className="text-sm font-medium"
                      >
                        Client Secret
                      </label>
                      <Input
                        id="inter-client-secret"
                        type="password"
                        required
                        aria-required="true"
                        value={interClientSecret}
                        onChange={(e) => {
                          setInterClientSecret(e.target.value)
                          setInterFieldErrors((prev) => ({
                            ...prev,
                            clientSecret: '',
                          }))
                          setInterSaved(false)
                        }}
                        error={interFieldErrors.clientSecret}
                        placeholder="Client Secret"
                      />
                    </div>
                  </div>

                  {/* Certificado (.crt) */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <label
                          htmlFor="inter-certificate"
                          className="text-sm font-medium"
                        >
                          Certificado (.crt, conteúdo PEM)
                        </label>
                        {certKind === 'certificate' && (
                          <Badge variant="success">
                            <CheckCircle2 className="h-3 w-3" />
                            Formato PEM reconhecido
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <GuideFieldHint
                          slug="inter"
                          field="inter-certificate"
                        />
                        <input
                          ref={certInputRef}
                          type="file"
                          accept=".crt,.pem,.cer,.key"
                          hidden
                          data-testid="inter-cert-file-input"
                          onChange={(e) => {
                            void handlePemUpload(
                              e.target.files?.[0],
                              'certificate',
                            )
                            e.target.value = ''
                          }}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => certInputRef.current?.click()}
                        >
                          <Upload className="h-3.5 w-3.5" />
                          Carregar arquivo (.crt)
                        </Button>
                      </div>
                    </div>
                    <textarea
                      id="inter-certificate"
                      rows={4}
                      required
                      aria-required="true"
                      aria-invalid={Boolean(interFieldErrors.cert || interCertError || certWarning)}
                      value={interCert}
                      onChange={(e) => {
                        setInterCert(e.target.value)
                        setInterCertError(null)
                        setInterFieldErrors((prev) => ({ ...prev, cert: '' }))
                        setInterSaved(false)
                      }}
                      placeholder="Carregue o arquivo .crt ou cole aqui o conteúdo PEM do certificado"
                      className="flex w-full rounded-md border-[1.5px] border-input bg-card px-3 py-2 font-mono text-xs shadow-xs transition-colors focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25"
                    />
                    {interFieldErrors.cert && (
                      <p className="text-xs text-destructive">{interFieldErrors.cert}</p>
                    )}
                    {(interCertError || certWarning) && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-lg border border-[var(--amber)]/35 bg-[var(--amber-subtle)] px-3 py-2 text-xs text-[var(--amber-fg)]"
                      >
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{interCertError ?? certWarning}</span>
                      </div>
                    )}
                  </div>

                  {/* Chave Privada (.key) */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <label
                          htmlFor="inter-private-key"
                          className="text-sm font-medium"
                        >
                          Chave Privada (.key, conteúdo PEM)
                        </label>
                        {keyKind === 'private-key' && (
                          <Badge variant="success">
                            <CheckCircle2 className="h-3 w-3" />
                            Formato de chave PEM reconhecido
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <GuideFieldHint
                          slug="inter"
                          field="inter-private-key"
                        />
                        <input
                          ref={keyInputRef}
                          type="file"
                          accept=".crt,.pem,.cer,.key"
                          hidden
                          data-testid="inter-key-file-input"
                          onChange={(e) => {
                            void handlePemUpload(
                              e.target.files?.[0],
                              'private-key',
                            )
                            e.target.value = ''
                          }}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => keyInputRef.current?.click()}
                        >
                          <Upload className="h-3.5 w-3.5" />
                          Carregar arquivo (.key)
                        </Button>
                      </div>
                    </div>
                    <textarea
                      id="inter-private-key"
                      rows={4}
                      required
                      aria-required="true"
                      aria-invalid={Boolean(interFieldErrors.key || interKeyError || keyWarning)}
                      value={interKey}
                      onChange={(e) => {
                        setInterKey(e.target.value)
                        setInterKeyError(null)
                        setInterFieldErrors((prev) => ({ ...prev, key: '' }))
                        setInterSaved(false)
                      }}
                      placeholder="Carregue o arquivo .key ou cole aqui o conteúdo PEM da chave privada"
                      className="flex w-full rounded-md border-[1.5px] border-input bg-card px-3 py-2 font-mono text-xs shadow-xs transition-colors focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25"
                    />
                    {interFieldErrors.key && (
                      <p className="text-xs text-destructive">{interFieldErrors.key}</p>
                    )}
                    {(interKeyError || keyWarning) && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-lg border border-[var(--amber)]/35 bg-[var(--amber-subtle)] px-3 py-2 text-xs text-[var(--amber-fg)]"
                      >
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{interKeyError ?? keyWarning}</span>
                      </div>
                    )}
                  </div>

                  {/* Webhook Inter (real path) */}
                  <div className="space-y-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/60 p-3 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-medium">
                        Webhook (configure no Internet Banking Empresas):
                      </p>
                      <GuideFieldHint slug="inter" field="inter-webhook" />
                    </div>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 overflow-x-auto rounded border border-[var(--border)] bg-card px-2 py-1 font-mono text-xs">
                        {MOCK_ORIGIN}/api/inter/webhook
                      </code>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        aria-label={
                          copiedKey === 'inter-wh'
                            ? 'URL do webhook do Inter copiada'
                            : 'Copiar URL do webhook do Inter'
                        }
                        onClick={() =>
                          void copyText(
                            `${MOCK_ORIGIN}/api/inter/webhook`,
                            'inter-wh',
                          )
                        }
                      >
                        {copiedKey === 'inter-wh' ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>

                <CardFooter>
                  <span className="text-xs text-muted-foreground">
                    {interSaved
                      ? 'Configurações do Inter salvas na sessão local.'
                      : 'Leitura dos arquivos .crt/.key feita 100% no navegador (limite 32 KB).'}
                  </span>
                  <Button type="submit" size="sm">
                    <Save className="h-3.5 w-3.5" />
                    Salvar Configurações
                  </Button>
                </CardFooter>
              </form>
            </Card>
          )}

          {paymentProvider === 'asaas' && (
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <CardTitle>Asaas — Credenciais</CardTitle>
                    <CardDescription>
                      Configure a API key da sua conta Asaas.
                    </CardDescription>
                  </div>
                  <Badge variant={asaasSaved ? 'success' : 'secondary'}>
                    {asaasSaved ? 'Salvo (simulado)' : 'Não salvo'}
                  </Badge>
                </div>
              </CardHeader>

              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault()
                  if (!asaasApiKey.trim()) {
                    setAsaasError('Informe a API Key da sua conta Asaas.')
                    setAsaasSaved(false)
                    return
                  }
                  setAsaasError(null)
                  setAsaasSaved(true)
                }}
              >
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="asaas-env" className="text-sm font-medium">
                        Ambiente
                      </label>
                      <select
                        id="asaas-env"
                        className={SELECT_CLASS}
                        value={asaasEnv}
                        onChange={(e) => {
                          setAsaasEnv(e.target.value as 'sandbox' | 'production')
                          setAsaasSaved(false)
                        }}
                      >
                        <option value="sandbox">Sandbox (Testes)</option>
                        <option value="production">Produção</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="asaas-api-key"
                          className="text-sm font-medium"
                        >
                          API Key
                        </label>
                        <GuideFieldHint slug="asaas" field="asaas-api-key" />
                      </div>
                      <Input
                        id="asaas-api-key"
                        type="password"
                        required
                        aria-required="true"
                        value={asaasApiKey}
                        onChange={(e) => {
                          setAsaasApiKey(e.target.value)
                          setAsaasError(null)
                          setAsaasSaved(false)
                        }}
                        error={asaasError ?? undefined}
                        placeholder="Chave de API gerada no painel Asaas"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/60 p-3 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-medium">
                        Webhook (configure no painel Asaas):
                      </p>
                      <GuideFieldHint slug="asaas" field="asaas-webhook-url" />
                    </div>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 overflow-x-auto rounded border border-[var(--border)] bg-card px-2 py-1 font-mono text-xs">
                        {MOCK_ORIGIN}/api/asaas/webhook
                      </code>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        aria-label={
                          copiedKey === 'asaas-wh'
                            ? 'URL do webhook do Asaas copiada'
                            : 'Copiar URL do webhook do Asaas'
                        }
                        onClick={() =>
                          void copyText(
                            `${MOCK_ORIGIN}/api/asaas/webhook`,
                            'asaas-wh',
                          )
                        }
                      >
                        {copiedKey === 'asaas-wh' ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>

                <CardFooter>
                  <span className="text-xs text-muted-foreground">
                    {asaasSaved
                      ? 'Configurações do Asaas salvas na sessão local.'
                      : 'Simulação offline — nenhuma requisição é enviada ao Asaas.'}
                  </span>
                  <Button type="submit" size="sm">
                    <Save className="h-3.5 w-3.5" />
                    Salvar Configurações
                  </Button>
                </CardFooter>
              </form>
            </Card>
          )}
        </TabsContent>

        {/* ── TAB 2: ASSINATURA DIGITAL (ZapSign / D4Sign / Clicksign) ── */}
        <TabsContent value="assinatura">
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <CardTitle>Assinatura Digital de Contratos</CardTitle>
                  <CardDescription>
                    Configure o provedor de assinatura eletrônica para contratos
                    de locação e venda.
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <IntegrationGuideButton slug={signatureGuideSlug} />
                  <Badge
                    variant={
                      signatureSaved && signatureProvider
                        ? 'success'
                        : 'warning'
                    }
                  >
                    {signatureSaved && signatureProvider
                      ? 'Configurado'
                      : 'Pendente'}
                  </Badge>
                </div>
              </div>
            </CardHeader>

            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault()
                const errs: Record<string, string> = {}
                if (!signatureProvider)
                  errs.provider = 'Selecione um provedor de assinatura.'
                if (!signatureApiKey.trim())
                  errs.apiKey = 'Informe a API Key do provedor.'
                if (signatureProvider === 'd4sign' && !signatureApiSecret.trim())
                  errs.apiSecret = 'Informe a CryptKey do D4Sign.'
                if (Object.keys(errs).length > 0) {
                  setSignatureErrors(errs)
                  setSignatureSaved(false)
                  return
                }
                setSignatureErrors({})
                setSignatureSaved(true)
              }}
            >
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="signature-provider"
                      className="text-sm font-medium"
                    >
                      Provedor
                    </label>
                    <select
                      id="signature-provider"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(signatureErrors.provider)}
                      className={SELECT_CLASS}
                      value={signatureProvider}
                      onChange={(e) => {
                        setSignatureProvider(
                          e.target.value as
                            | ''
                            | 'zapsign'
                            | 'd4sign'
                            | 'clicksign',
                        )
                        setSignatureErrors({})
                        setSignatureSaved(false)
                      }}
                    >
                      <option value="">Selecione...</option>
                      <option value="zapsign">ZapSign</option>
                      <option value="d4sign">D4Sign</option>
                      <option value="clicksign">Clicksign</option>
                    </select>
                    {signatureErrors.provider && (
                      <p className="text-xs text-destructive">
                        {signatureErrors.provider}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="signature-env"
                      className="text-sm font-medium"
                    >
                      Ambiente
                    </label>
                    <select
                      id="signature-env"
                      className={SELECT_CLASS}
                      value={signatureEnv}
                      onChange={(e) => {
                        setSignatureEnv(
                          e.target.value as 'sandbox' | 'production',
                        )
                        setSignatureSaved(false)
                      }}
                    >
                      <option value="sandbox">Sandbox (Testes)</option>
                      <option value="production">Produção</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="signature-api-key"
                        className="text-sm font-medium"
                      >
                        API Key
                      </label>
                      <GuideFieldHint
                        slug={signatureGuideSlug}
                        field={
                          signatureProvider === 'd4sign'
                            ? 'd4sign-token-api'
                            : 'zapsign-api-token'
                        }
                      />
                    </div>
                    <Input
                      id="signature-api-key"
                      type="password"
                      required
                      aria-required="true"
                      value={signatureApiKey}
                      onChange={(e) => {
                        setSignatureApiKey(e.target.value)
                        setSignatureErrors((prev) => ({ ...prev, apiKey: '' }))
                        setSignatureSaved(false)
                      }}
                      error={signatureErrors.apiKey}
                      placeholder="Chave de API do provedor"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="signature-api-secret"
                        className="text-sm font-medium"
                      >
                        API Secret{' '}
                        {signatureProvider === 'd4sign'
                          ? '(CryptKey)'
                          : '(opcional)'}
                      </label>
                      {signatureProvider === 'd4sign' && (
                        <GuideFieldHint
                          slug="d4sign"
                          field="d4sign-crypt-key"
                        />
                      )}
                    </div>
                    <Input
                      id="signature-api-secret"
                      type="password"
                      required={signatureProvider === 'd4sign'}
                      aria-required={signatureProvider === 'd4sign'}
                      value={signatureApiSecret}
                      onChange={(e) => {
                        setSignatureApiSecret(e.target.value)
                        setSignatureErrors((prev) => ({ ...prev, apiSecret: '' }))
                        setSignatureSaved(false)
                      }}
                      error={signatureErrors.apiSecret}
                      placeholder={
                        signatureProvider === 'd4sign'
                          ? 'CryptKey do D4Sign'
                          : 'Secret adicional (se necessário)'
                      }
                    />
                  </div>
                </div>

                {signatureProvider && (
                  <div className="space-y-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/60 p-3 text-sm">
                    <p className="font-medium">
                      Webhook (configure no painel do provedor):
                    </p>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 overflow-x-auto rounded border border-[var(--border)] bg-card px-2 py-1 font-mono text-xs">
                        {MOCK_ORIGIN}/api/webhooks/signature/{signatureProvider}
                      </code>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        aria-label={
                          copiedKey === 'sig-wh'
                            ? 'URL do webhook de assinatura copiada'
                            : 'Copiar URL do webhook de assinatura'
                        }
                        onClick={() =>
                          void copyText(
                            `${MOCK_ORIGIN}/api/webhooks/signature/${signatureProvider}`,
                            'sig-wh',
                          )
                        }
                      >
                        {copiedKey === 'sig-wh' ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </Button>
                    </div>
                  </div>
                )}

                <div className="rounded-md border border-[var(--info)]/30 bg-[var(--info-subtle)] p-3 text-xs text-[var(--info-fg)]">
                  <p className="mb-1 font-semibold">Provedores suportados:</p>
                  <ul className="list-inside list-disc space-y-0.5">
                    <li>
                      <strong>ZapSign</strong> — API direta baseada em token
                    </li>
                    <li>
                      <strong>D4Sign</strong> — Requer API Key + CryptKey
                    </li>
                    <li>
                      <strong>Clicksign</strong> — API v3 com envelopes e
                      suporte ICP-Brasil
                    </li>
                  </ul>
                </div>
              </CardContent>

              <CardFooter>
                <span className="text-xs text-muted-foreground">
                  {signatureSaved
                    ? 'Configuração de assinatura salva na sessão local.'
                    : 'Todos os provedores possuem validade jurídica (Lei 14.063/2020).'}
                </span>
                <Button type="submit" size="sm">
                  <Save className="h-3.5 w-3.5" />
                  Salvar Configurações
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>

        {/* ── TAB 3: INTEGRAÇÕES (Bureau + 7 Portais/Sociais com modal) ── */}
        <TabsContent value="integracoes" className="space-y-6">
          <BureauIntegrationCard key={resetNonce} />

          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <CardTitle>Integrações</CardTitle>
                  <CardDescription>
                    Portais imobiliários, redes sociais e canais de comunicação.
                  </CardDescription>
                </div>
                <IntegrationGuideButton
                  slug="feed-xml"
                  label="Guia Feed XML"
                />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/60 p-3 text-sm">
                <p className="font-medium">
                  Feed XML geral (cadastre nos portais):
                </p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 overflow-x-auto whitespace-nowrap rounded border border-[var(--border)] bg-card px-2 py-1.5 font-mono text-xs">
                    {MOCK_ORIGIN}/api/feed?company_id={MOCK_COMPANY_ID}
                  </code>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-label={
                      copiedKey === 'feed-main'
                        ? 'URL do Feed XML geral copiada'
                        : 'Copiar URL do Feed XML geral'
                    }
                    onClick={() =>
                      void copyText(
                        `${MOCK_ORIGIN}/api/feed?company_id=${MOCK_COMPANY_ID}`,
                        'feed-main',
                      )
                    }
                  >
                    {copiedKey === 'feed-main' ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {PORTALS.map((portal) => {
                  const cfg = portalConfigs[portal.key]
                  const isActive = !!cfg?.active
                  const isConfigured = portal.required.every((r) =>
                    cfg?.values?.[r]?.trim(),
                  )

                  return (
                    <button
                      key={portal.key}
                      type="button"
                      onClick={() => openPortalModal(portal.key)}
                      className={
                        isActive
                          ? 'cursor-pointer rounded-lg border border-[var(--color-primary-200)] bg-[var(--accent-subtle)] p-4 text-left transition-all hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                          : 'cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 text-left transition-all hover:border-[var(--accent)] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                      }
                    >
                      <div className="flex items-center gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold">
                              {portal.name}
                            </span>
                            {isActive && isConfigured ? (
                              <Badge variant="success" className="text-[10px]">
                                Ativo
                              </Badge>
                            ) : isActive ? (
                              <Badge variant="warning" className="text-[10px]">
                                Incompleto
                              </Badge>
                            ) : null}
                          </div>
                          <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                            {portal.description}
                          </p>
                        </div>
                        <Settings2 className="h-4 w-4 shrink-0 text-muted-foreground" />
                      </div>
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Modal de configuração do portal (espelho de imobsaas PortaisTab) */}
          <AlertDialog
            open={activePortal !== null}
            onOpenChange={(open) => {
              if (!open) setPortalModalKey(null)
            }}
          >
            <AlertDialogContent
              role="dialog"
              onOverlayClick={() => setPortalModalKey(null)}
              onEscapeKeyDown={() => setPortalModalKey(null)}
              className="max-h-[85vh] max-w-lg overflow-y-auto"
            >
              {activePortal && (
                <>
                  <AlertDialogHeader>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <AlertDialogTitle>{activePortal.name}</AlertDialogTitle>
                        <AlertDialogDescription>
                          {activePortal.description}
                        </AlertDialogDescription>
                      </div>
                      <IntegrationGuideButton slug={activePortal.guideSlug} />
                    </div>
                  </AlertDialogHeader>

                  <div className="space-y-4">
                    {activePortal.fields.map((field) => (
                      <div key={field.id} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <label
                            htmlFor={`portal-${field.id}`}
                            className="text-sm font-medium"
                          >
                            {field.label}
                          </label>
                          {field.guideField && (
                            <GuideFieldHint
                              slug={activePortal.guideSlug}
                              field={field.guideField}
                            />
                          )}
                        </div>
                        <Input
                          id={`portal-${field.id}`}
                          required={activePortal.required.includes(field.id)}
                          aria-required={activePortal.required.includes(field.id)}
                          value={portalDraft[field.id] ?? ''}
                          onChange={(e) => {
                            setPortalDraft((prev) => ({
                              ...prev,
                              [field.id]: e.target.value,
                            }))
                            setPortalErrors((prev) => ({
                              ...prev,
                              [field.id]: '',
                            }))
                          }}
                          error={portalErrors[field.id]}
                          placeholder={field.placeholder}
                          helperText={field.hint}
                        />
                      </div>
                    ))}

                    <div className="space-y-3 border-t border-[var(--border)] pt-3">
                      <div className="space-y-1">
                        <p className="text-xs font-medium">
                          Feed XML (publicação de imóveis)
                        </p>
                        <code className="block overflow-x-auto whitespace-nowrap rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-1.5 font-mono text-xs">
                          {MOCK_ORIGIN}/api/feed?company_id={MOCK_COMPANY_ID}
                          &amp;target={activePortal.key}
                        </code>
                      </div>

                      {activePortal.leadWebhook && (
                        <div className="space-y-1">
                          <p className="text-xs font-medium">
                            Webhook de Leads (recebimento automático)
                          </p>
                          <code className="block overflow-x-auto whitespace-nowrap rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-1.5 font-mono text-xs">
                            {MOCK_ORIGIN}
                            {activePortal.leadWebhook}
                          </code>
                          {activePortal.leadHint && (
                            <p className="text-xs text-muted-foreground">
                              {activePortal.leadHint}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <AlertDialogFooter>
                    <AlertDialogCancel type="button">
                      Cancelar
                    </AlertDialogCancel>
                    <Button type="button" onClick={savePortalModal}>
                      {portalConfigs[activePortal.key]?.active
                        ? 'Salvar'
                        : 'Ativar Portal'}
                    </Button>
                  </AlertDialogFooter>
                </>
              )}
            </AlertDialogContent>
          </AlertDialog>
        </TabsContent>

        {/* ── TAB 4: AGENDA (Feed iCal + Google Agenda) ────────── */}
        <TabsContent value="agenda" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <CardTitle>Sincronização de Agenda (iCal &amp; Google)</CardTitle>
                  <CardDescription>
                    Assine o calendário de visitas via link iCal/Apple ou
                    conecte o Google Agenda via OAuth.
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={googleConnected ? 'success' : 'secondary'}>
                    {googleConnected
                      ? 'Google Conectado (simulado)'
                      : 'Google Desconectado'}
                  </Badge>
                  <IntegrationGuideButton slug="google-agenda" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/60 p-3">
                <p className="text-xs font-semibold">
                  Link iCal / Apple Calendar (somente leitura)
                </p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 overflow-x-auto whitespace-nowrap rounded border border-[var(--border)] bg-card px-2 py-1.5 font-mono text-xs">
                    {MOCK_ORIGIN}/api/calendar/ical/demo-token.ics
                  </code>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-label={
                      copiedKey === 'ical'
                        ? 'Link iCal copiado'
                        : 'Copiar link iCal'
                    }
                    onClick={() =>
                      void copyText(
                        `${MOCK_ORIGIN}/api/calendar/ical/demo-token.ics`,
                        'ical',
                      )
                    }
                  >
                    {copiedKey === 'ical' ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--border)] p-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium">
                    Google Agenda (sincronização bidirecional)
                  </p>
                  <GuideFieldHint
                    slug="google-agenda"
                    field="google-calendar-oauth"
                    label="Como conectar com Google?"
                  />
                </div>
                <Button
                  type="button"
                  variant={googleConnected ? 'outline' : 'default'}
                  onClick={() => setGoogleConnected((prev) => !prev)}
                >
                  {googleConnected
                    ? 'Desconectar Google Agenda'
                    : 'Conectar Google Agenda'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ── TAB 5: E-MAIL (SMTP — 6 campos reais do imobsaas) ── */}
        <TabsContent value="email">
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <CardTitle>E-mail (SMTP)</CardTitle>
                  <CardDescription>
                    Configure seu servidor de e-mail para enviar notificações e
                    comunicações.
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <IntegrationGuideButton slug="smtp" />
                  <Badge variant={smtpSaved && smtpHost.trim() ? 'success' : 'warning'}>
                    {smtpSaved && smtpHost.trim() ? 'Configurado' : 'Pendente'}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault()
                const errs: Record<string, string> = {}
                if (!smtpHost.trim()) errs.host = 'Informe o servidor SMTP.'
                if (!smtpPort.trim()) errs.port = 'Informe a porta SMTP.'
                if (!smtpUser.trim()) errs.user = 'Informe o usuário SMTP.'
                if (!smtpPass.trim()) errs.pass = 'Informe a senha ou App Password.'
                if (Object.keys(errs).length > 0) {
                  setSmtpErrors(errs)
                  setSmtpSaved(false)
                  return
                }
                setSmtpErrors({})
                setSmtpSaved(true)
              }}
            >
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="smtp-host" className="text-sm font-medium">
                      Servidor SMTP
                    </label>
                    <GuideFieldHint slug="smtp" field="smtp-host" />
                  </div>
                  <Input
                    id="smtp-host"
                    required
                    aria-required="true"
                    value={smtpHost}
                    onChange={(e) => {
                      setSmtpHost(e.target.value)
                      setSmtpErrors((prev) => ({ ...prev, host: '' }))
                      setSmtpSaved(false)
                    }}
                    error={smtpErrors.host}
                    placeholder="smtp.gmail.com"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="smtp-port" className="text-sm font-medium">
                    Porta
                  </label>
                  <Input
                    id="smtp-port"
                    type="number"
                    required
                    aria-required="true"
                    value={smtpPort}
                    onChange={(e) => {
                      setSmtpPort(e.target.value)
                      setSmtpErrors((prev) => ({ ...prev, port: '' }))
                      setSmtpSaved(false)
                    }}
                    error={smtpErrors.port}
                    placeholder="587"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="smtp-user" className="text-sm font-medium">
                      Usuário
                    </label>
                    <GuideFieldHint slug="smtp" field="smtp-user" />
                  </div>
                  <Input
                    id="smtp-user"
                    required
                    aria-required="true"
                    value={smtpUser}
                    onChange={(e) => {
                      setSmtpUser(e.target.value)
                      setSmtpErrors((prev) => ({ ...prev, user: '' }))
                      setSmtpSaved(false)
                    }}
                    error={smtpErrors.user}
                    placeholder="usuario@empresa.com"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="smtp-pass" className="text-sm font-medium">
                      Senha
                    </label>
                    <GuideFieldHint slug="smtp" field="smtp-pass" />
                  </div>
                  <Input
                    id="smtp-pass"
                    type="password"
                    required
                    aria-required="true"
                    value={smtpPass}
                    onChange={(e) => {
                      setSmtpPass(e.target.value)
                      setSmtpErrors((prev) => ({ ...prev, pass: '' }))
                      setSmtpSaved(false)
                    }}
                    error={smtpErrors.pass}
                    placeholder="Senha ou App Password"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="smtp-from-email"
                    className="text-sm font-medium"
                  >
                    E-mail Remetente
                  </label>
                  <Input
                    id="smtp-from-email"
                    type="email"
                    value={smtpFromEmail}
                    onChange={(e) => {
                      setSmtpFromEmail(e.target.value)
                      setSmtpSaved(false)
                    }}
                    placeholder="contato@empresa.com"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="smtp-from-name"
                    className="text-sm font-medium"
                  >
                    Nome Remetente
                  </label>
                  <Input
                    id="smtp-from-name"
                    value={smtpFromName}
                    onChange={(e) => {
                      setSmtpFromName(e.target.value)
                      setSmtpSaved(false)
                    }}
                    placeholder="Imobiliária Exemplo"
                  />
                </div>
              </CardContent>
              <CardFooter>
                <span className="text-xs text-muted-foreground">
                  {smtpSaved
                    ? 'SMTP salvo na sessão local.'
                    : 'Para Google Workspace / Gmail, utilize uma Senha de App.'}
                </span>
                <Button type="submit" size="sm">
                  <Save className="h-3.5 w-3.5" />
                  Salvar Configurações
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>

        {/* ── TAB 6: AVANÇADO (Webhook Externo) ────────────────── */}
        <TabsContent value="avancado">
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <CardTitle>Webhook Externo</CardTitle>
                  <CardDescription>
                    Receba notificações de eventos (novos leads, contratos,
                    pagamentos) em seu sistema.
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <IntegrationGuideButton slug="webhook" />
                  <Badge variant={webhookSaved && webhookUrl.trim() ? 'success' : 'warning'}>
                    {webhookSaved && webhookUrl.trim() ? 'Configurado' : 'Pendente'}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault()
                if (!webhookUrl.trim()) {
                  setWebhookError('Informe a URL de destino do webhook.')
                  setWebhookSaved(false)
                  return
                }
                setWebhookError(null)
                setWebhookSaved(true)
              }}
            >
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="webhook-url"
                        className="text-sm font-medium"
                      >
                        URL do Webhook
                      </label>
                      <GuideFieldHint slug="webhook" field="webhook-url" />
                    </div>
                    <Input
                      id="webhook-url"
                      type="url"
                      required
                      aria-required="true"
                      value={webhookUrl}
                      onChange={(e) => {
                        setWebhookUrl(e.target.value)
                        setWebhookError(null)
                        setWebhookSaved(false)
                      }}
                      error={webhookError ?? undefined}
                      placeholder="https://seu-sistema.com/webhook"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="webhook-secret"
                        className="text-sm font-medium"
                      >
                        Secret (HMAC)
                      </label>
                      <GuideFieldHint slug="webhook" field="webhook-secret" />
                    </div>
                    <Input
                      id="webhook-secret"
                      type="password"
                      value={webhookSecret}
                      onChange={(e) => {
                        setWebhookSecret(e.target.value)
                        setWebhookSaved(false)
                      }}
                      placeholder="Chave para validar assinatura"
                    />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Enviaremos um POST com payload JSON e header{' '}
                  <code className="rounded bg-[var(--bg-subtle)] px-1">
                    X-Webhook-Signature
                  </code>{' '}
                  para validação.
                </p>
              </CardContent>
              <CardFooter>
                <span className="text-xs text-muted-foreground">
                  {webhookSaved
                    ? 'Webhook salvo na sessão local.'
                    : 'Compatível com n8n, Make, Zapier ou backend próprio.'}
                </span>
                <Button type="submit" size="sm">
                  <Save className="h-3.5 w-3.5" />
                  Salvar Configurações
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function SettingsWithParams() {
  const searchParams = useSearchParams()
  const tabParam = searchParams.get('tab') as SettingsTab | null
  const initialTab =
    tabParam && VALID_TABS.includes(tabParam) ? tabParam : 'cobrancas'
  const billingParam = searchParams.get('billing')
  const initialBilling =
    billingParam === 'asaas'
      ? 'asaas'
      : billingParam === 'manual'
        ? 'manual'
        : 'inter'
  const sigParam = searchParams.get('signature')
  const initialSignature =
    sigParam === 'd4sign'
      ? 'd4sign'
      : sigParam === 'clicksign'
        ? 'clicksign'
        : 'zapsign'

  return (
    <SettingsContent
      key={searchParams.toString()}
      initialTab={initialTab}
      initialBilling={initialBilling}
      initialSignature={initialSignature}
    />
  )
}

export default function SettingsPage() {
  return (
    <React.Suspense
      fallback={
        <div className="py-12 text-center text-sm text-muted-foreground">
          Carregando configurações...
        </div>
      }
    >
      <SettingsWithParams />
    </React.Suspense>
  )
}
