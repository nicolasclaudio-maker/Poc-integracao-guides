# Task — poc-guias-integracoes: POC Standalone de Guias Visuais das Integrações

**State:** `COMPLETE` (código P0–P7 + P9 concluído e verificado; P8 produção de mídia `.webm`/`.webp` e piloto seguem em paralelo com o time)
**Risk:** `LOW` (repositório standalone isolado; risco `MEDIUM` apenas no checklist de portabilidade para `imobsaas`)
**Surface:** `GREENFIELD_POC`
**Reversibility:** `EASY`

---

## 1. Intent & Desired Outcome
- **Problem:** Configurar integrações na Lumenimob (Banco Inter mTLS, Asaas, ZapSign/D4Sign, SMTP com senha de app, portais Canal Pro/ImovelWeb, Meta, Google Agenda, Webhook, Bureau) exige credenciais externas complexas, causando abandono e tickets de suporte.
- **Desired Outcome:** Construir uma POC standalone (Next.js 16 + Tailwind + tokens Lumenimob, sem banco/Supabase) que valida **a experiência completa** — catálogo único, modal stepper com vídeo curto/print, links `"Onde encontro?"` por campo, upload/validação de `.crt`/`.key` no Inter, Central de Ajuda (`/dashboard/ajuda`) e página pública (`/manual/integracoes/[slug]` + FAQ) — com módulos **100% portáveis** para o repositório principal `imobsaas`.

## 2. Acceptance Criteria
- [x] **AC1 (Scaffold Standalone):** App Next.js 16 + React 19 + Tailwind + `@radix-ui/react-alert-dialog` rodando localmente e pronto para `npm run build` (Vercel) sem variáveis de ambiente obrigatórias.
- [x] **AC2 (Catálogo Único):** `src/lib/help/integration-guides/` tipado com as 13 integrações do inventário e teste unitário de integridade (`catalog.test.ts`) verde.
- [x] **AC3 (Componentes Portáveis):** `IntegrationGuideButton`, `GuideFieldHint`, `IntegrationGuideDialog` e `GuideStepMedia` construídos sobre `AlertDialog`, com suporte a vídeo em loop (`preload="none"` + `poster`), print anotado, placeholder, modo ampliado, `prefers-reduced-motion` e `type="button"` em todos os botões.
- [x] **AC4 (Telas de Configuração):** Réplicas fiéis das abas de `/dashboard/settings` (Cobranças Inter/Asaas, Assinatura ZapSign/D4Sign, Integrações/Portais com modal, Agenda, E-mail SMTP, Avançado Webhook), `/dashboard/distribution` e card Bureau, com botão por card e link `"Onde encontro?"` por campo.
- [x] **AC5 (Facilitador PEM Inter):** Upload local de `.crt`/`.key` (leitura client-side via `file.text()`, limite 32 KB) + validação inline (`pem.ts`) com testes unitários verdes.
- [x] **AC6 (Central de Ajuda):** `/dashboard/ajuda` com busca por palavra-chave e seção `"Integrações"` gerada automaticamente do catálogo.
- [x] **AC7 (Público + FAQ):** `/manual/integracoes`, `/manual/integracoes/[slug]` (estáticas) e seção FAQ com pergunta direcionando aos guias.
- [x] **AC8 (Barra de Cenários da POC):** Controle flutuante para alternar visualização **Flag ON vs. Flag OFF**, trocar provedores rapidamente e resetar formulários durante apresentações e testes com pilotos.
- [x] **AC9 (Evidência Automatizada):** `npx tsc --noEmit`, `npm run lint`, `npm run test:unit`, `npm run build` e Playwright E2E verdes.
- [x] **AC10 (Segurança de Mídia):** Guarda anti-segredos ativa em `catalog.test.ts` e `scripts/verify-baseline.sh`; nenhuma credencial ou dado real exposto (placeholders ativos até a entrega das mídias em P8).

## 3. Constraints & Non-Goals
- **Non-Goals:** Integração real com Supabase/Redis/auth, chamadas reais às APIs de Inter/Asaas/ZapSign, banco de dados, analytics/telemetria, redesign dos cards da Lumenimob.
- **Constraints:**
  - Usar `@radix-ui/react-alert-dialog` (mesmo primitivo do `imobsaas`, evitando `@radix-ui/react-dialog`).
  - Manter `src/lib/help/**` e `src/components/help/**` **livres de imports de mocks da POC**, para cópia direta no `imobsaas`.
  - Usar os mesmos CSS tokens (`--bg`, `--fg`, `--fg-muted`, `--border`, `--warning`, `--success`) do `imobsaas`.

## 4. Execution Plan
Ver [`plan.md`](./plan.md), unidades **P0–P9** + checklist de portabilidade para `imobsaas`.

## 5. Decisions & Trade-offs
| ID | Decisão | Alternativas rejeitadas | Motivação |
|---|---|---|---|
| D1 | Repo standalone para POC, com módulos portáveis 1:1 | Desenvolver direto no `imobsaas` | Permite deploy imediato na Vercel e testes com pilotos sem risco no repo principal |
| D2 | Modal construído sobre `AlertDialog` | Adicionar `react-dialog` | Mantém paridade exata com as dependências do `imobsaas` |
| D3 | Mídia em 3 níveis (vídeo / print anotado / texto) | Vídeo em todas | Equilibra clareza e custo de gravação/manutenção |
| D4 | Vídeo WebM VP9 em loop sem áudio | GIF | 5–10× menor, texto nítido, pausável e acessível |
| D5 | Página pública em `/manual/integracoes/[slug]` | `/guias/[slug]` | Alinhado à estrutura `/manual` já existente no `imobsaas` |

## 6. Progress & Checkpoint
- **Fase atual:** Unidades **P0, P1, P2, P3, P4, P5, P6, P7 e P9** implementadas e validadas (`tsc`, `eslint`, `8/8` testes unitários, `next build` com 20 páginas estáticas/SSG, `5/5` testes E2E Playwright e `verify-baseline.sh` verdes).
- **Próximo passo:** Produção/inserção das mídias `.webm`/`.webp` (P8) em `public/guides/<slug>/`, deploy na Vercel e execução do piloto com 5–6 imobiliárias.
