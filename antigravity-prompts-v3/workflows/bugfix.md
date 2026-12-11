# Workflow — Bugfix

## Objetivo

Provar um mecanismo causal com a melhor evidência viável, corrigir a causa com menor mudança segura e prevenir regressão.

Bugfix é end-to-end por padrão.

## 1. Triage

Classifique:

- `DETERMINISTIC`;
- `INTERMITTENT`;
- `ENVIRONMENT_SPECIFIC`;
- `PRODUCTION_ONLY`;
- `UNKNOWN`.

Classifique também impacto e risco.

## 2. Cadeia causal

Mapeie:

```text
trigger
→ mechanism/root cause
→ propagation
→ observable symptom
```

Não confunda correlação com causa.

## 3. Evidence ladder

Use a evidência mais forte viável:

1. teste automatizado reproduzível;
2. fixture/reprodução controlada;
3. integração local;
4. trace/log/stack/network/request-response;
5. reprodução manual controlada;
6. hipótese instrumentada pendente.

Para bug determinístico, prefira RED automatizado antes da correção.

Para bug intermitente/produção, não invente um teste artificial se ele não reproduz o mecanismo real.

## 4. Baseline

Capture:

- comando/ação;
- resultado;
- motivo da falha;
- ambiente relevante.

Se não reproduzir, declare limite da evidência.

## 5. Correção

Corrija o mecanismo, não o sintoma. Antes de editar função, método ou contrato compartilhado, faça `grep` de todos os callers no repositório para resolver a causa uma única vez sem quebrar consumidores.

Evite:

- catch vazio;
- guard que apenas silencia erro sem resolver origem;
- retries ilimitados;
- `any`/ignore para ocultar problema;
- mudanças simultâneas em várias hipóteses;
- **espiral de remendos em `I`:** se a correção exigir **2+ remendos locais seguidos** em implementação (`I`), pare e escale para `planning` (§7) — o defeito provavelmente está no contrato/estado (`T`) ou na fronteira (`E`).

## 6. Verificação

Depois da correção:

1. repita a evidência de baseline;
2. prove GREEN ou ausência do mecanismo;
3. rode regressão proporcional;
4. inspecione diff;
5. produza o **Briefing Contrastivo Pós-Diff** proporcional ao risco (`workflows/implementation.md` §8: fluxo `arquivo:linha`, alternativa descartada e pontos frágeis do diff; omitindo-o ao acionar `INDEPENDENT_VERIFIER`).

## 7. Quando chamar planning

Entre em planning se a correção exigir:

- múltiplos subsistemas;
- schema;
- API pública;
- arquitetura;
- nova dependency;
- HIGH+;
- rollback não trivial.

## 8. Incidente

Mitigação e correção definitiva são estados diferentes.

Registre explicitamente:

```text
MITIGATED
ROOT_CAUSE_CONFIRMED
PERMANENT_FIX_VERIFIED
```

Não use `COMPLETE` enquanto critérios da tarefa não estiverem satisfeitos.

## Saída

```text
STATE:
CLASSIFICATION:
TRIGGER:
ROOT_CAUSE:
PROPAGATION:
SYMPTOM:
BASELINE_EVIDENCE:
FIX:
POST_FIX_EVIDENCE:
DIFF_BRIEF:
REGRESSION:
RESIDUAL_RISK:
```
