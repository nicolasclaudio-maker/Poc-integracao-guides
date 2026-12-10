# Policy — Architecture & Code Boundaries

## Objetivo

Preservar coerência estrutural sem transformar style preference em dogma.

## 1. Repository-first

Antes de introduzir padrão novo, descubra:

- módulo equivalente;
- naming;
- dependency direction;
- abstrações existentes;
- runtime/deployment constraints.

## 2. Simplicidade & Anti-Abstração Prematura

Prefira a solução mais simples que satisfaz:

- correctness;
- security;
- operability;
- maintainability;
- explicit requirements.

- **Escada de Reuso:** Antes de escrever código novo, pare no primeiro degrau que resolver o requisito com segurança: `(1) módulo/helper já existente no repositório ➔ (2) stdlib da linguagem/plataforma (JDK 21+, Go stdlib, Web/Node APIs) ➔ (3) dependência já instalada no BOM/manifesto ➔ (4) código próprio mínimo`.
- **Inline-First vs. Deep Modules (Teste da Deleção):** Lógica pequena de único call-site permanece inline — proibido criar micro-helpers, hooks, wrappers pass-through ou interfaces `1:1` sem variação real. **Quando extrair:** crie módulo/seam novo apenas quando uma **interface pequena esconder implementação densa (*Deep Module*)** ou houver **≥ 2 implementações reais** (ex.: adapter de I/O externo + fake in-memory determinístico). Se deletar a abstração apenas elimina repasse sem espalhar complexidade nos callers, ela não deve existir.
- Não adicione camada porque “é clean architecture” sem driver concreto.

## 3. Dependency direction

Respeite boundaries já estabelecidos.

Quando um import novo cruza boundary, valide se a arquitetura permite.

## 4. Public contracts & Execução Schema-First

Mudanças em:

- API;
- events;
- schema compartilhado;
- env;
- storage;
- CLI;

precisam considerar backward compatibility e consumidores existentes.

**Padrão Schema-First:** Em mudanças que atravessam múltiplas camadas (Banco ➔ Backend ➔ Frontend), atualize primeiro o contrato/schema compartilhado (`Zod`, `OpenAPI`, `Drizzle`, tipos gerados do banco) na primeira unidade de execução. Use o compilador/typechecker (`tsc --noEmit`, `cargo check`, etc.) como sensor determinístico para guiar e validar todos os pontos de consumo.

## 5. Async/side effects

Operações pesadas ou dependentes de serviços externos devem respeitar mecanismo assíncrono já adotado quando existir.

Não introduza fila/serviço novo sem driver.

## 6. Data consistency & Declarative-First SQL

Operações que precisam ser atômicas devem ter boundary transacional adequado. Não simule atomicidade no client, mas tampouco desloque regra de aplicação comum para SQL procedural pesado:

- **DDL Declarativo Primeiro:** Prefira schema e invariantes declarativos (`CREATE`/`ALTER TABLE`, `INDEX`, `CHECK`, `UNIQUE`, `FOREIGN KEY`, policies RLS simples) combinados com queries/transações parametrizadas na aplicação.
- **Restrição a SQL Procedural:** Evite `LANGUAGE plpgsql`, blocos `DO $$`, functions/RPCs, triggers e backfills imperativos complexos, salvo quando estritamente inevitável (ex.: lock/atomicidade crítica no banco, auditoria mandatória ou helper `SECURITY DEFINER` de RLS) e explicitamente aprovado em `HUMAN_GATE`.

## 7. Observability

Novos failure modes operacionais relevantes precisam ser diagnosticáveis.

## 8. Architecture decisions

Registre decisão quando:

- muda boundary;
- cria tecnologia estrutural;
- altera modelo de persistência;
- estabelece contrato difícil de reverter;
- trade-off precisa sobreviver ao chat.

## 9. Reversibilidade

Quanto mais difícil o rollback, maior deve ser:

- evidência;
- planejamento;
- gate;
- rollout gradual.

## 10. Generated facts

Versões, contagens e caminhos derivados não pertencem a esta policy. Use `generated/`.
