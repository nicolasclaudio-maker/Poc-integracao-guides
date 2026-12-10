# AGENTS.md — imobsaas-integration-guides-poc

Este repositório utiliza o **Harness V3** como entrypoint operacional para agentes de engenharia de software.

## 1. AI Engineering Harness

Entrypoint canônico: `antigravity-prompts-v3/AGENTS.md`

Para qualquer tarefa de engenharia:
1. Leia `antigravity-prompts-v3/AGENTS.md`, `antigravity-prompts-v3/00-operating-contract.md` e `antigravity-prompts-v3/routing.md`;
2. Consulte a memória semântica do projeto via MCP `ai-memory` (`memory_query` com `workspace="default"` e `project="imobsaas-integration-guides-poc"` conforme `.ai-memory.toml`) antes de investigar subsistemas;
3. Carregue workflows e policies somente sob demanda (*progressive disclosure*);
4. Use `specs/<task>/task.md` (via `python3 antigravity-prompts-v3/scripts/new-task.py <id>`) para tarefas MEDIUM/HIGH;
5. Ao concluir (`COMPLETE`), promova decisões/gotchas para o `ai-memory` (`memory_write_page`) e arquive a spec com `python3 antigravity-prompts-v3/scripts/archive-task.py --all-completed --apply`;
6. Respeite os gates de risco, proteção contra falsos-verdes e evidência empírica.

## 2. Regras Não-Negociáveis

1. **Leia antes de editar:** Nunca adivinhe contratos ou schemas sem inspecionar o código real.
2. **Schema-First:** Em mudanças multi-camada, atualize schemas/tipos compartilhados primeiro e use o typechecker como oráculo.
3. **Preservação de workspace:** Inspecione `git status --short` antes de editar. Alterações do usuário são sagradas.
4. **Orçamento de Skills:** Mantenha apenas skills específicas de domínio/runtime em `.agents/skills/` (6 a 10 no máximo).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
