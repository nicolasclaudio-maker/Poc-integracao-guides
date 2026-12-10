# Plan — poc-guias-integracoes (Standalone → Portável para `imobsaas`)

Ordem recomendada: **P0 → P1 → P2 → P3 → P4 → P5 → P6 → P7 → P8 (paralelo) → P9**.
Tudo que fica em `src/lib/help/**` e `src/components/help/**` é **código de produção portável** para o `imobsaas`. O restante (`src/app/**` e mocks) forma o shell da POC para validação visual e testes de usabilidade.

```mermaid
flowchart LR
  P0["P0 Scaffold Next 16<br/>+ tokens Lumenimob"] --> P1["P1 Catálogo (13 guias)<br/>+ catalog.test.ts"]
  P1 --> P2["P2 Componentes<br/>Dialog / Button / Hint"]
  P2 --> P3["P3 Telas Settings,<br/>Distribution & Bureau"]
  P3 --> P4["P4 Inter PEM<br/>upload + pem.ts"]
  P2 --> P5["P5 Central de Ajuda<br/>/dashboard/ajuda"]
  P1 --> P6["P6 Público /manual/integracoes<br/>+ FAQ"]
  P3 & P5 & P6 --> P7["P7 Barra de Cenários<br/>(ON/OFF + presets)"]
  P8["P8 Mídia .webm/.webp<br/>(time, paralelo)"] --> P9["P9 E2E + Testes Piloto<br/>+ Portabilidade"]
  P4 & P7 --> P9
```

---

## P0 — Scaffold Next.js 16 + Design Tokens Lumenimob

```yaml
id: P0
objective: App Next.js 16 standalone rodando com os mesmos tokens e primitivos UI do imobsaas
depends_on: []
changes:
  create:
    - package.json (Next 16, React 19, Tailwind, lucide-react, @radix-ui/react-alert-dialog, @radix-ui/react-tabs, tsx, playwright)
    - next.config.ts, tsconfig.json, postcss.config.mjs
    - src/app/globals.css (tokens --bg, --fg, --fg-muted, --border, --warning, --success)
    - src/app/layout.tsx, src/app/page.tsx (hub inicial com links para Settings, Ajuda, Manual Público e FAQ)
    - src/components/ui/{alert-dialog,button,card,tabs,badge}.tsx (paridade com imobsaas)
    - src/lib/utils.ts (cn)
oracle: npm run build && npx tsc --noEmit
invalidation: conflito de versão React 19 / Radix → alinhar versões exatas do package.json do imobsaas
rollback: git reset
risk: LOW
```

---

## P1 — Catálogo Único (13 integrações) + Teste de Integridade [PORTÁVEL]

```yaml
id: P1
objective: Fonte única tipada dos guias, validada por teste unitário determinístico
depends_on: [P0]
changes:
  create:
    - src/lib/help/render-bold.tsx
    - src/lib/help/integration-guides/types.ts
    - src/lib/help/integration-guides/index.ts
    - src/lib/help/integration-guides/{inter,asaas,zapsign,d4sign,smtp,meta,canal-pro,imovelweb,whatsapp,google-agenda,bureau,feed-xml,webhook}.ts
    - src/lib/help/integration-guides/catalog.test.ts
oracle: npm run test:unit && npx tsc --noEmit
invalidation: necessidade de edição de guias sem deploy (CMS/DB — fora da POC)
rollback: remover src/lib/help/
risk: LOW
```

### Contrato (`types.ts`)
```ts
export type GuideSlug =
  | 'inter' | 'asaas' | 'zapsign' | 'd4sign' | 'smtp'
  | 'canal-pro' | 'imovelweb' | 'feed-xml'
  | 'meta' | 'whatsapp' | 'google-agenda' | 'webhook' | 'bureau'

export type GuideMedia =
  | { kind: 'video'; src: string; poster: string; alt: string }
  | { kind: 'image'; src: string; alt: string }

export interface GuideStep {
  id: string
  title: string
  body: string          // aceita **negrito**
  media?: GuideMedia    // ausente = placeholder "Mídia em produção"
  field?: string        // id do campo na tela (para GuideFieldHint)
  warning?: string
}

export interface IntegrationGuide {
  slug: GuideSlug
  title: string
  summary: string
  estimatedMinutes: number
  tier: 'video' | 'image' | 'text'
  prerequisites: string[]
  steps: GuideStep[]
  troubleshooting: { q: string; a: string }[]
  keywords: string[]
  verifiedAt: string    // ISO yyyy-mm-dd
}
```

### Inventário & Níveis de Mídia
| Nível | Guias | Formato |
|---|---|---|
| **A — Vídeo** | `inter`, `asaas`, `zapsign`, `d4sign`, `smtp`, `meta` | `.webm` (5–20 s, loop, sem áudio) + `.jpg` poster |
| **B — Print anotado** | `canal-pro`, `imovelweb`, `whatsapp`, `google-agenda`, `bureau` | `.webp` com setas e destaques |
| **C — Texto** | `feed-xml`, `webhook` | Texto + 1 print da Lumenimob |

### `catalog.test.ts` (`node --import tsx --test`)
- Slugs únicos, `step.id` único por guia, `steps.length >= 1`.
- Todo `media.src` e `media.poster` existe em `public/` e começa com `/guides/<slug>/`.
- `verifiedAt` válido (aviso > 90 dias; falha > 180 dias).
- Guarda anti-segredos: nenhum texto casa com `/-----BEGIN|\$aact_|sk_live|Bearer\s/`.

---

## P2 — Componentes de UI do Guia [PORTÁVEL]

```yaml
id: P2
objective: Stepper com mídia, botão de card e link por campo, sem mudar o design
depends_on: [P1]
changes:
  create:
    - src/components/help/integration-guide.tsx
oracle: npx tsc --noEmit + E2E P9
invalidation: AlertDialog limitar UX do modo ampliado → avaliar solução alternativa antes de portar
rollback: remover arquivo
risk: LOW
```

- **Exports:** `IntegrationGuideButton`, `GuideFieldHint`, `GuideStepMedia`.
- **Comportamento:**
  - Modal sobre `AlertDialog`, largura `max-w-2xl` com toggle **Ampliar** (`max-w-5xl`).
  - `initialStep` (calculado via `stepIndexForField`) reseta toda vez que o modal abre.
  - Só o passo atual é montado; `<video autoPlay muted loop playsInline preload="none" poster={poster}>`.
  - Respeita `prefers-reduced-motion: reduce` (desliga `autoPlay`, exibe `controls`).
  - Navegação por teclado (← / →), `aria-live="polite"`, `<details>` de troubleshooting no último passo.
  - **Todos os botões com `type="button"`** para nunca submeter formulários pais.

---

## P3 — Telas de Configuração, Distribuição e Bureau (Shell da POC)

```yaml
id: P3
objective: Replicar os cards reais da Lumenimob com os botões e links de guia integrados
depends_on: [P2]
changes:
  create:
    - src/app/dashboard/settings/page.tsx (abas: Cobranças [Inter/Asaas], Assinatura [ZapSign/D4Sign], Integrações [Portais + modal], Agenda, E-mail SMTP, Avançado Webhook)
    - src/app/dashboard/distribution/page.tsx (Feed XML + Facebook/Instagram)
    - src/components/settings/bureau-integration-card.tsx
oracle: npx tsc --noEmit + navegação manual + E2E P9
invalidation: divergência de layout frente ao imobsaas → copiar estrutura JSX dos cards do repo principal
rollback: remover páginas
risk: LOW
```

---

## P4 — Inter: Upload Local de `.crt`/`.key` e Validação PEM [PORTÁVEL]

```yaml
id: P4
objective: Eliminar "abrir arquivo no bloco de notas e colar" e prevenir erro de PEM trocado
depends_on: [P3]
changes:
  create:
    - src/lib/help/pem.ts
    - src/lib/help/pem.test.ts
  modify:
    - src/app/dashboard/settings/page.tsx
oracle: npm run test:unit (pem.test.ts) + E2E upload fixture
invalidation: Inter adotar .pfx/.p12 obrigatório → requer conversão server-side (fora da POC)
rollback: reverter botão/aviso
risk: LOW
```

- `detectPem(text)` → `'certificate' | 'private-key' | 'invalid' | 'empty'` (valida BEGIN/END).
- Input `<input type="file" accept=".crt,.pem,.cer,.key" hidden>` com limite 32 KB; leitura client-side via `file.text()`.
- Aviso inline não bloqueante quando o tipo colado/carregado não bate com o campo.

---

## P5 — Central de Ajuda (`/dashboard/ajuda`)

```yaml
id: P5
objective: Seção "Integrações" gerada automaticamente do catálogo, integrada à busca
depends_on: [P2]
changes:
  create:
    - src/app/dashboard/ajuda/manual-data.ts
    - src/app/dashboard/ajuda/page.tsx
oracle: E2E (buscar "certificado" → item Inter → abrir guia passo a passo)
rollback: remover arquivos
risk: LOW
```

---

## P6 — Páginas Públicas (`/manual/integracoes/[slug]`) + FAQ

```yaml
id: P6
objective: Guias acessíveis sem login (link do suporte, SEO, pré-venda)
depends_on: [P1, P2]
changes:
  create:
    - src/app/(marketing)/manual/integracoes/page.tsx
    - src/app/(marketing)/manual/integracoes/[slug]/page.tsx
    - src/components/marketing/faq.tsx
oracle: npm run build (static params) + E2E (/manual/integracoes/inter 200; inválido 404)
rollback: remover rotas
risk: LOW
```

- Next 16: `params` é `Promise<{ slug: string }>`, usar `generateStaticParams()` e `generateMetadata()`.
- Renderização vertical de todos os passos com `GuideStepMedia` (sem modal).

---

## P7 — Barra Flutuante "Cenários da POC"

```yaml
id: P7
objective: Facilitar demos e sessões de usabilidade (alternar Flag ON/OFF e cenários)
depends_on: [P3, P5, P6]
changes:
  create:
    - src/components/poc/poc-scenario-bar.tsx (componente exclusivo da POC; NÃO portar para imobsaas)
  modify:
    - src/app/layout.tsx
oracle: alternar Flag OFF oculta todos os botões/links de guia instantaneamente
rollback: remover componente
risk: LOW
```

---

## P8 — Produção de Mídia (Paralelo, Time)

- **Pastas:** `public/guides/<slug>/<stepId>.webm` + `<stepId>.jpg` (vídeo) ou `<stepId>.webp` (print).
- **Spec:** 1280×720, 24 fps, sem áudio, 5–20 s, ≤ 1,5 MB/clipe; prints ≤ 300 KB; total ≤ 30 MB.
- **Conversão:**
  ```bash
  ffmpeg -i raw.mp4 -an -vf "scale=1280:-2,fps=24" -c:v libvpx-vp9 -crf 38 -b:v 0 out.webm
  ffmpeg -i raw.mp4 -ss 1 -frames:v 1 -q:v 4 out.jpg
  ```
- **Segurança (obrigatório antes do merge):** sem secrets, tokens, PEMs, CNPJs, saldos ou nomes reais; credenciais de sandbox revogadas; revisão por 2ª pessoa.

---

## P9 — E2E Playwright, Piloto e Critérios Go/No-Go

```yaml
id: P9
objective: Evidência automatizada completa + validação com 5–6 imobiliárias piloto
depends_on: [P4, P5, P6, P7]
changes:
  create:
    - playwright.config.ts
    - e2e/integration-guides.spec.ts
    - e2e/fixtures/fake-cert.pem, e2e/fixtures/fake-key.pem
oracle: npx tsc --noEmit && npm run lint && npm run test:unit && npm run build && npx playwright test
rollback: n/a
risk: LOW
```

### Critérios Go/No-Go (Piloto: 5–6 imobiliárias, 4 tarefas)
- **Conclusão sem ajuda:** ≥ 80% das tarefas no total e ≥ 4 de 5 no Inter.
- **Tempo mediano:** ≤ 10 min no Inter; ≤ 5 min nas demais.
- **Facilidade (SEQ):** média ≥ 5,5 / 7.
- **Segurança & Performance:** zero vazamento nas mídias; vídeo não baixado antes da abertura do modal.

---

## Checklist de Portabilidade para o `imobsaas` (após "Go")

1. Copiar `src/lib/help/**` e `src/components/help/**` diretamente para `imobsaas/`.
2. Copiar `public/guides/**` (ou apontar URLs para Supabase Storage/CDN se > 30 MB).
3. Inserir `<IntegrationGuideButton>` e `<GuideFieldHint>` nos cards reais de `settings/page.tsx`, `distribution/page.tsx` e `bureau-integration-card.tsx` (1–3 linhas por card).
4. Integrar seção `"Integrações"` em `src/app/dashboard/ajuda/page.tsx` e copiar `src/app/(marketing)/manual/integracoes/**`.
5. **Proxy (`imobsaas/src/proxy.ts`):** adicionar `webm|mp4` ao matcher estático para evitar chamadas `supabase.auth.getUser()` em cada clipe.
6. **NÃO copiar** `src/components/poc/poc-scenario-bar.tsx` nem os mocks da POC.
