# Lumenimob — POC de Guias Visuais de Integrações

Repositório standalone e autocontido para desenvolver e validar os **guias visuais passo a passo (vídeos curtos em loop + prints anotados)** para configuração das integrações da Lumenimob — sem depender de Supabase, Redis ou banco de dados, pronto para deploy na Vercel e validação com o time e imobiliárias piloto.

Os módulos de catálogo, componentes de UI e utilitários (`src/lib/help/**` e `src/components/help/**`) são construídos com **paridade 1:1** com o repositório principal (`imobsaas`), para migração direta após aprovação.

## Onde está o planejamento
- **Contrato da tarefa:** [`specs/poc-guias-integracoes/task.md`](specs/poc-guias-integracoes/task.md)
- **Plano executável (P0–P9):** [`specs/poc-guias-integracoes/plan.md`](specs/poc-guias-integracoes/plan.md)
- **Harness Operacional:** [`AGENTS.md`](AGENTS.md) → [`antigravity-prompts-v3/AGENTS.md`](antigravity-prompts-v3/AGENTS.md)

## Verificações do Harness
```bash
bash scripts/verify-baseline.sh
bash antigravity-prompts-v3/scripts/verify-harness.sh
```
