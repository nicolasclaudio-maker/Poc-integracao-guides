# Routing — Seleção de Workflow, Cerimônia e Agentes

O roteador minimiza cerimônia: escolha o **menor fluxo que produz evidência suficiente** (gates de risco em `00-operating-contract.md` §6).

## 1. Classificação Inicial (Passo 0 — Risco × Terreno)
- **Tipo:** `BUGFIX | FEATURE | REFACTOR | SECURITY | ARCHITECTURE | DOCUMENTATION | LEARNING | AUDIT`
- **Risco:** `LOW | MEDIUM | HIGH | CRITICAL` *(trava anti-falso-baixo-risco: tocou em schema/migration, auth/RLS, dinheiro ou contrato público externo → **nunca** é `LOW`)*
- **Superfície:** `KNOWN_SURFACE | UNCERTAIN_SURFACE`
- **Reversibilidade:** `EASY | MODERATE | HARD`
- **Briefing E-T-I (opcional):** Se o usuário enviar o rascunho curto `[E] / [T] / [I]`, mapeie diretamente para drivers (`architecture`), dados/contratos (`planning`) e oráculos/falhas (`implementation`/`review`) sem cerimônia extra.

## 2. Mudança Pequena e Conhecida (`LOW`)
Critérios: 1–3 arquivos, comportamento local, reversível, sem schema/auth/API pública/dinheiro.
```text
session-start → implementation → verification
```
- Sem arquivo de spec persistente; use mini-plano inline de 3–5 bullets marcando `[MODIFY]`/`[CREATE]`.

## 3. Feature Não Trivial (`MEDIUM` / `HIGH`)
- Superfície conhecida (`E → T → I`): `session-start → planning → implementation → review`
- Superfície incerta resolúvel por leitura: `session-start → discovery → planning → implementation → review`
- Terreno nebuloso com limite físico desconhecido (`Spike → Descarta → E → T → I`): `session-start → discovery (Spike isolado) → descartar código do Spike (preservar só fatos OBSERVED) → planning → implementation → review`
- Crie `specs/<task>/task.md` via `scripts/new-task.py <id>`. Em `HIGH`, pare em `HUMAN_GATE` antes de mutação irreversível.

## 4. Bugfix
```text
session-start → bugfix → review
```
- Isole causa raiz (gatilho ➔ mecanismo ➔ propagação ➔ sintoma) e prove o defeito antes de corrigir. `planning` só entra se exigir reestruturação multi-módulo ou schema.

## 5. Arquitetura, Schema ou Segurança (`HIGH` / `CRITICAL`)
```text
session-start → discovery → architecture → planning → HUMAN_GATE → implementation → INDEPENDENT_VERIFIER → review
```

## 6. Refactor & Codebase Audit
- **Refactor local** (preserva comportamento): `implementation → review` (com oráculo de preservação).
- **Refactor cross-cutting:** `discovery → planning → implementation → review`.
- **Codebase Audit** (legado/onboarding): `session-start → codebase-audit`.

## 7. Regra Anti-Cerimônia para Specs
- **Zero arquivo:** mudanças `LOW` locais e diretas.
- **`task.md` unificado (padrão `MEDIUM`/`HIGH`):** intenção, ACs, plano `MODIFY`/`CREATE` e progresso em documento único.
- **Multi-file (`--multi-file`):** apenas iniciativas multi-sessão com dezenas de decisões.

## 8. Política de Multi-Agent Conservadora
- **Single-agent é o padrão.** Proibido criar pipelines fixos de múltiplos agentes por ritual.
- **Subagentes autorizados exclusivamente para:**
  1. `INDEPENDENT_VERIFIER`: verificação cética `READ-ONLY` obrigatória em `HIGH`/`CRITICAL` antes de `COMPLETE`;
  2. `PARALLEL_DISCOVERY`: varredura read-only simultânea de subsistemas desacoplados;
  3. `SECURITY_AUDIT`: auditoria isolada de fronteiras de autenticação/RLS/dados.
- Agentes paralelos nunca escrevem na mesma árvore sem worktree/workspace isolado.
