# Antigravity Engineering Harness v3

> Camada de controle operacional, engenharia de contexto e *enforcement* mecânico para engenharia de software assistida por agentes de IA (Antigravity, Claude Code, Codex, Cursor, Gemini CLI).

Este repositório é o **template mestre** do framework. Ele não é uma coleção de prompts longos para copiar e colar: é uma arquitetura de controle instalada dentro de cada projeto para tornar o trabalho com agentes **previsível, auditável, econômico em tokens e seguro por padrão**.

---

## Sumário

1. [Por que este framework existe](#1-por-que-este-framework-existe)
2. [Como o framework funciona na prática](#2-como-o-framework-funciona-na-prática)
3. [Arquitetura em 6 camadas](#3-arquitetura-em-6-camadas)
4. [Autonomia proporcional ao risco e Stop Gates](#4-autonomia-proporcional-ao-risco-e-stop-gates)
5. [Gestão de contexto e memória em duas camadas](#5-gestão-de-contexto-e-memória-em-duas-camadas)
6. [Enforcement mecânico (o que não depende da boa vontade do modelo)](#6-enforcement-mecânico)
7. [Como usar no dia a dia (com o time)](#7-como-usar-no-dia-a-dia)
8. [Instalação em projetos, sincronização e manutenção](#8-instalação-em-projetos-sincronização-e-manutenção)
9. [Estrutura do repositório](#9-estrutura-do-repositório)

---

## 1. Por que este framework existe

Sem uma camada de controle, agentes de IA em repositórios reais tendem a falhar nos mesmos pontos:

| Problema comum sem harness | Como o Harness v3 resolve |
|---|---|
| **Context rot / sobrecarga de instruções** | Core enxuto (`AGENTS.md`, contrato e roteador) + *progressive disclosure*: workflows e policies só entram quando alteram uma decisão. |
| **Burocracia excessiva ou zero rigor** | Roteamento proporcional ao risco: ajuste de UI vai direto para implementação; migration/auth/pagamento trava em `HUMAN_GATE`. |
| **Falsos-verdes (*self-verification*)** | `capability-guard.py` bloqueia `.skip`, `.only`, `@ts-ignore`, remoção silenciosa de testes, SQL procedural não aprovado e asserções tautológicas. |
| **Amnésia entre sessões** | Checkpoint estruturado em `specs/<task>/task.md` (Working Memory) + consolidação semântica no `ai-memory` MCP ao concluir. |
| **Vazamento de segredos e comandos destrutivos** | Bloqueio mecânico no diff/pre-commit contra `.env`, chaves privadas, `git push --force`, `git reset --hard` e `git clean -fd`. |
| **Catálogo inchado de skills genéricas** | Orçamento rígido de **6 a 10 skills** de domínio/runtime em `.agents/skills/`, auditado via `prune-skills.py` e `harness-lint.py`. |

---

## 2. Como o framework funciona na prática

O desenvolvedor não escolhe workflows manualmente nem microgerencia o agente passo a passo. Você fornece **intenção, critérios de aceite e limites**; o framework decide o fluxo mínimo capaz de produzir evidência suficiente:

```text
Desenvolvedor (intenção + requisitos + fora de escopo)
  │
  ▼
AGENTS.md  ──►  00-operating-contract.md  ──►  session-start.md
  │                                               ├─ git status / diff preflight
  │                                               ├─ consulta task.md + ai-memory
  ▼                                               └─ classifica Tipo, Risco e Superfície
routing.md
  ├── LOW (1–3 arquivos, local, reversível)
  │     └──► implementation ──► verification ──► COMPLETE
  │
  ├── MEDIUM (feature multi-arquivo / regra reversível)
  │     └──► [discovery] ──► planning (specs/<task>/task.md) ──► implementation ──► review ──► COMPLETE
  │
  ├── BUGFIX
  │     └──► diagnóstico causal (gatilho → mecanismo → propagação → sintoma) ──► correção ──► review
  │
  └── HIGH / CRITICAL (schema, RLS/auth, pagamentos, contrato público, infra)
        └──► discovery ──► architecture ──► planning ──► HUMAN_GATE (NEEDS_DECISION)
              ──► implementation ──► INDEPENDENT_VERIFIER (read-only) ──► review ──► COMPLETE
```

> **Regra de ouro:** Código vivo, schema, config, Git e testes sempre têm precedência sobre qualquer documentação ou snapshot cacheado.

---

## 3. Arquitetura em 6 camadas

O framework separa claramente responsabilidades que normalmente ficam misturadas em prompts gigantes:

| Camada | Onde vive | Papel no sistema |
|---|---|---|
| **1. Core Operacional** | `AGENTS.md`, `00-operating-contract.md`, `routing.md` | Contrato mínimo carregado em toda tarefa: classes epistêmicas (`OBSERVED` / `INFERRED` / `UNKNOWN`), estados canônicos, precedência, risco e roteamento. |
| **2. Workflows sob Demanda** | `workflows/*.md` | Protocolos específicos carregados apenas quando selecionados pelo `routing.md` (`session-start`, `discovery`, `planning`, `implementation`, `bugfix`, `review`, `architecture`, `codebase-audit`, `documentation`, `handoff`). |
| **3. Policies Canônicas** | `policies/*.md` | Invariantes não-duplicados de `security.md`, `architecture.md`, `context.md` e `verification.md`, carregados somente quando relevantes ao risco. |
| **4. Working Memory da Tarefa** | `specs/<task>/task.md` | Estado vivo e de baixa cerimônia da tarefa ativa (`Intent`, `ACs`, `Execution Plan`, `Decisions`, `Checkpoint`, `Verification`). |
| **5. Memória Semântica de Longo Prazo** | `.ai-memory.toml` + MCP `ai-memory` | Wiki Markdown versionada (`OKF v0.2`) + índice SQLite FTS5/vetorial local para preservar decisões (`decisions/`) e armadilhas (`concepts/`) após arquivar a spec. |
| **6. Enforcement Mecânico & Evals** | `scripts/*`, `evals/*`, `ci/*` | Scripts determinísticos que validam estrutura, boundaries, diff, contexto derivado, telemetria e casos de regressão comportamental do agente. |

Documentação longa para humanos fica isolada em [`USAGE.md`](USAGE.md) e [`REFERENCES.md`](REFERENCES.md) — **nunca carregadas por padrão pelo agente**.

---

## 4. Autonomia proporcional ao risco e Stop Gates

O framework calibra o grau de autonomia pelo impacto e pela reversibilidade da mudança:

| Nível de risco | Exemplos típicos | Modo de execução | O que é exigido antes de `COMPLETE` |
|---|---|---|---|
| **`LOW`** | Copy, ajuste de UI local, pequena correção reversível (1–3 arquivos) | **AUTO** | Mini-plano inline, teste/lint focal e inspeção de `git diff`. Zero arquivo em `specs/`. |
| **`MEDIUM`** | Feature multi-arquivo, regra de negócio reversível, endpoint interno | **GUARDED** | `specs/<task>/task.md`, testes focais + não-regressão, typecheck/lint e `review`. |
| **`HIGH`** | Migrations/schema, auth/RLS, contratos públicos, pagamentos, infra | **HUMAN_GATE** | Para em `NEEDS_DECISION` antes de mutação irreversível + **`INDEPENDENT_VERIFIER`** read-only cético. |
| **`CRITICAL`** | Exclusão de dados, segredos, produção, rollback incerto | **HUMAN_GATE** | Tudo de `HIGH` + plano de rollback testado e autorização humana explícita. |

### Estados canônicos e veredictos

- **Estados de execução:** `READY` · `IN_PROGRESS` · `BLOCKED` · `NEEDS_DECISION` · `INVALIDATED` · `COMPLETE`
- **Veredictos de review:** `APPROVE` · `REQUEST_CHANGES` · `INSUFFICIENT_EVIDENCE`
- **Lacunas de plataforma:** restrições que dependem do ambiente externo (filesystem sandbox, egress firewall, branch protection) são explicitadas como `NEEDS_EXTERNAL_CONFIGURATION`.

---

## 5. Gestão de contexto e memória em duas camadas

Para evitar tanto a perda de contexto entre sessões quanto o inchaço da janela do modelo:

1. **Ordem de aquisição (*Progressive Disclosure*):**
   `task.md` ativo → `memory_query` (`ai-memory` com `workspace`/`project` de `.ai-memory.toml`) → símbolos e arquivos reais no Git → workflow selecionado → policy relevante ao risco → snapshots em `generated/`.
2. **Working Memory (`specs/<task>/task.md`):**
   - Mantém apenas tarefas ativas (alerta acima de 15 pastas ou arquivos `> 150KB`, proibindo binários/dumps).
   - Serve como checkpoint confiável para retomar uma tarefa no dia seguinte ou trocar de agente/modelo via `workflows/handoff.md`.
3. **Memória Semântica (`Specs ➔ ai-memory ➔ Archive`):**
   - Ao atingir `COMPLETE`, decisões arquiteturais e *gotchas* são promovidos para o `ai-memory` e a spec é arquivada em `docs/archive/specs/` via `scripts/archive-task.py`.
4. **Orçamento estrito de Skills (6 a 10 por projeto):**
   - Workflows gerais moram em `workflows/`, não em skills genéricas duplicadas. `.agents/skills/` concentra apenas contexto de domínio, runtime e análise profunda (`architectural-analyzer`, `component-deep-analyzer`), com symlinks para `.claude/skills` quando necessário.

---

## 6. Enforcement mecânico

Tudo o que pode ser verificado de forma determinística deixa de depender da obediência do LLM:

| Mecanismo | Script | O que garante automaticamente |
|---|---|---|
| **Lint estrutural e de contexto** | `scripts/harness-lint.py` | Valida arquivos obrigatórios, proíbe caminhos absolutos de máquina, tokens legados, core inchado, bloat em `specs/` e excesso/duplicação de skills. |
| **Guarda de capacidades e anti-falso-verde** | `scripts/capability-guard.py` | Inspeciona `--diff` ou `--staged` (via hook `pre-commit` e CI): bloqueia segredos (`.env`, `.key`, private keys, tokens), comandos Git destrutivos, `.skip`/`.only`/`@Disabled`/`xit`, asserções tautológicas, `@ts-ignore`, remoção não justificada de testes e SQL procedural (`plpgsql`/triggers) sem `-- harness-allow`. |
| **Suíte de regressão dos guards** | `scripts/test-harness-guards.py` | Executa **12 cenários unitários determinísticos** validando o próprio `capability-guard.py`. |
| **Snapshots derivados do projeto** | `scripts/generate-context.py` | Detecta stack/ecosistema, migrations, manifesto de testes e capacidades MCP em `generated/*.md` e verifica frescor com `--check-freshness`. |
| **Verificação completa (oráculo)** | `scripts/verify-harness.sh` | Executa lint, geração + check de frescor, `capability-guard.py --diff`, os 12 testes de guarda e validação de todos os JSONs. |
| **Evals orientados a resultado** | `scripts/score-run.py` + `evals/` | Pontua execuções (`run.json`) contra casos de regressão em `evals/cases/` (`001` a `008`: roteamento, human gates, escopo, self-verification, continuidade). |
| **Telemetria de execução** | `scripts/telemetry.py` | Registra e sumariza execuções em `runtime/telemetry.jsonl` (risco, workflow, arquivos alterados, gates, retries, duração). |

---

## 7. Como usar no dia a dia

### 1. Como pedir uma tarefa ao agente

Não dê receitas manuais ("abra X, leia Y, crie plano Z"). Descreva o **problema, requisitos e fora de escopo**:

```text
Adicione filtro por status à listagem de contratos.

Requisitos:
- suportar active, expired e cancelled;
- manter comportamento atual quando nenhum filtro for informado;
- persistir filtro na URL.

Fora de escopo:
- alterar schema ou API pública.

Use o harness v3 deste repositório.
```

### 2. Criando tarefas persistentes (`MEDIUM` / `HIGH`)

```bash
# Padrão recomendado: documento único de baixa cerimônia (specs/<id>/task.md)
python3 antigravity-prompts-v3/scripts/new-task.py contract-termination --title "Distrato automatizado"

# Apenas para épicos multi-sessão que exijam múltiplos arquivos separados
python3 antigravity-prompts-v3/scripts/new-task.py big-refactor --multi-file
```

### 3. Retomando uma tarefa ou trocando de modelo/sessão

```text
Continue a tarefa `contract-termination` a partir do estado persistido no harness v3.
```

### 4. Fazendo review adversarial antes de PR/commit

```text
Faça review adversarial das alterações atuais usando o harness v3. Não altere código.
```

Para cenários detalhados (bugs intermitentes, incidentes urgentes, arquitetura, documentação e anti-padrões), consulte [`USAGE.md`](USAGE.md).

---

## 8. Instalação em projetos, sincronização e manutenção

### Iniciar um novo projeto do zero (1 comando)

```bash
bash scripts/init-project.sh /caminho/para/novo-projeto --slug meu-app
```

O bootstrapper executa automaticamente:
1. Inicializa Git e `.gitignore` seguro (dependências, builds e segredos);
2. Cria `.ai-memory.toml` com escopo `workspace`/`project`;
3. Instala `antigravity-prompts-v3/`, `.harness-version` e hook `pre-commit` (`capability-guard.py --staged`);
4. Cria symlink `specs -> antigravity-prompts-v3/specs` e entrypoints `AGENTS.md`, `GEMINI.md` e `CLAUDE.md`;
5. Configura `.agents/skills/` enxuto (`architectural-analyzer`, `component-deep-analyzer`, `<slug>-context`) + symlink `.claude/skills`;
6. Cria `scripts/verify-baseline.sh` e valida tudo com `verify-harness.sh`.

### Sincronizar projetos existentes com o template mestre

```bash
# Verificar se um projeto está defasado em relação ao template mestre (somente leitura)
bash scripts/sync-harness.sh /caminho/para/o/repositorio --check

# Atualizar documentos, workflows, policies, scripts e evals (preservando specs ativas e telemetry.jsonl)
bash scripts/sync-harness.sh /caminho/para/o/repositorio --install-hook
```

### Rotina de manutenção no projeto alvo

```bash
# Arquivar tarefas COMPLETE de specs/ para docs/archive/specs/ e consolidar no ai-memory
python3 antigravity-prompts-v3/scripts/archive-task.py --all-completed --apply

# Auditar e podar skills genéricas/duplicadas mantendo o orçamento de 6–10 skills
python3 antigravity-prompts-v3/scripts/prune-skills.py --apply

# Regenerar snapshots e rodar a suíte completa de verificação do harness
bash antigravity-prompts-v3/scripts/verify-harness.sh
```

### Integração no CI (GitHub Actions)

Copie [`ci/github-actions-harness.yml.example`](ci/github-actions-harness.yml.example) para `.github/workflows/harness-check.yml` no repositório alvo para rodar `verify-harness.sh` em pushes e `capability-guard.py --base` em todo Pull Request.

---

## 9. Estrutura do repositório

```text
.
├── README.md                        # Visão geral e arquitetura para o time
├── USAGE.md                         # Manual prático de operação humana (não carregado por padrão)
├── REFERENCES.md                    # Base conceitual (OpenAI, Anthropic, Spec Kit, ai-memory)
├── MIGRATION-v2-to-v3.md            # Guia de migração da v2 para a v3
├── AGENTS.md                        # Mapa operacional mínimo do agente
├── 00-operating-contract.md         # Invariantes, precedência, estados, risco e anti-falso-verde
├── routing.md                       # Roteador de workflows, cerimônia de specs e política multi-agent
├── workflows/                       # Fluxos sob demanda (session-start, discovery, planning, etc.)
├── policies/                        # Policies canônicas (context, verification, security, architecture)
├── generated/                       # Snapshots derivados via generate-context.py (baixa autoridade)
├── specs/_template/                 # Templates de Working Memory (task.md único ou multi-file)
├── skills/                          # Skills base copiadas no bootstrap (analyzers + learning opt-in)
├── evals/                           # Rubrica outcome-based, schema e 8 casos de regressão/capacidade
├── scripts/                         # Bootstrap, sync, lint, guards, geração de contexto, archive, telemetria
├── ci/                              # Exemplo de workflow GitHub Actions para o harness
└── runtime/                         # Documentação de artefatos efêmeros e requisitos de sandbox externo
```
