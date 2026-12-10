# Workflow — Review Adversarial

## Objetivo

Tentar falsificar a correção da mudança atual. Review é read-only por padrão.

## 1. Comece pelo diff

Inspecione:

```bash
git status --short
git diff --stat
git diff
```

Se houver base/branch adequada, use diff de PR.

## 2. Classifique superfície

A partir do diff, selecione eixos relevantes.

Eixos possíveis:

- correctness/business rules;
- auth/authorization;
- tenant isolation/RLS;
- secrets;
- API compatibility;
- schema/data migration;
- concurrency/idempotency;
- queues/retries;
- external integrations;
- error handling;
- client/server boundary;
- accessibility/UI;
- test quality;
- observability;
- performance.

Não aplique todos por ritual.

## 3. Falsificação

Para cada risco material:

1. qual invariante pode ter sido quebrada?
2. qual input/estado extremo prova isso?
3. existe caminho que bypassa validação?
4. teste atual realmente cobre o mecanismo?
5. há race/double execution?
6. há failure mode silencioso?
7. contratos antigos continuam válidos?
8. sobrou ruído pós-implementação sem poda (arquivo novo injustificado, helper/hook/wrapper de call-site único, estado redundante ou fallback para condição impossível)?
9. em mudança de banco, há SQL procedural (`PL/pgSQL`, `FUNCTION`/RPC, `TRIGGER`, `DO $$` ou backfill imperativo) sem aprovação registrada em `HUMAN_GATE` ou substituível por DDL declarativo (`CHECK`/`UNIQUE`/`FK`/`INDEX`)?
10. **(Olhar Reverso E-T-I)** alguma regra de negócio vazou para borda (Controller/UI), a força dominante original foi violada, falta sinal observável sem PII para diagnosticar falhas reais, ou o fluxo ficou obscuro para manutenção em 6 meses?

## 4. Evidência

Achado precisa ter:

- severidade;
- localização;
- mecanismo;
- impacto;
- evidência;
- correção exigida.

Evite style nit cosmético sem impacto, mas trate abstração prematura de uso único e SQL procedural desnecessário como dívida estrutural material.

## 5. Testes & Revisão Cega (`HIGH` / Multi-Modelo)

Pode executar verificadores não destrutivos para validar achados. Não modifique código durante review, salvo instrução explícita de fix-after-review.

Ao acionar `INDEPENDENT_VERIFIER` ou segundo modelo em modo `READ-ONLY` (ex.: `codex exec --sandbox read-only -C <repo> - < prompt.md` ou subagente isolado):
- Envie **exclusivamente** `CONTRACT` (critérios de aceite e invariantes) + `ARTIFACT` (`git diff` e arquivos tocados).
- **Omita deliberadamente a justificativa, narrativa ou conclusão do autor** para impedir contaminação por viés de confirmação.

## Veredictos

- `APPROVE`: nenhuma falha bloqueante encontrada com evidência disponível.
- `REQUEST_CHANGES`: defeito/risco material comprovado.
- `INSUFFICIENT_EVIDENCE`: não há base suficiente para aprovar ou reprovar com confiança.

## Saída

```text
VERDICT:
DIFF_SCOPE:
CHECKS_RUN:

FINDINGS:
- ID:
  severity:
  location:
  mechanism:
  impact:
  evidence:
  required_change:

LEAN_OPPORTUNITIES: -<N> lines possible | None
RESIDUAL_RISK:
```
