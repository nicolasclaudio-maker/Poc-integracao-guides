---
name: imobsaas-integration-guides-poc-context
description: Contexto arquitetural, domínio, inventário de integrações, contrato de portabilidade para o imobsaas e comandos de validação da POC de Guias Visuais de Integrações.
---

# Contexto do Projeto — imobsaas-integration-guides-poc

## 1. Visão Geral & Domínio
- **Objetivo:** Validar a implementação completa dos guias visuais (vídeos curtos `.webm` em loop + prints anotados `.webp`) para reduzir o atrito na configuração das 13 integrações da Lumenimob (Inter, Asaas, ZapSign, D4Sign, SMTP, Meta/Facebook/Instagram, Canal Pro ZAP/VivaReal/OLX, ImovelWeb, WhatsApp, Google Agenda, Bureau ACIB/Sophus, Feed XML e Webhook).
- **Estratégia:** App Next.js 16 standalone e autocontido (sem Supabase/Redis), replicando os tokens visuais e telas de Configurações, Distribuição, Central de Ajuda e `/manual/integracoes/[slug]` + FAQ público.
- **Portabilidade 1:1:** Tudo em `src/lib/help/` e `src/components/help/` deve ser 100% independente de mocks da POC, usando os mesmos tokens (`--bg`, `--fg`, `--fg-muted`, `--border`, `--warning`) e o primitivo `@radix-ui/react-alert-dialog` do `imobsaas`, permitindo cópia direta para produção após o "Go".

## 2. Fronteiras & Invariantes
- **Sem redesign:** Não alterar o layout dos cards da Lumenimob; apenas adicionar botão `"Como configurar"` e links `"Onde encontro?"` por campo.
- **Dentro de `<form>`:** Todos os botões de ajuda/modal usam `type="button"` para nunca disparar submit acidental.
- **Segurança:** Nenhum guia lê ou exibe credenciais salvas; mídias nunca podem expor secrets, tokens, PEMs, CNPJs ou saldos reais.
- **Feature Flag:** Controlado por `NEXT_PUBLIC_POC_INTEGRATION_GUIDES` (com alternador de demonstração na barra da POC para comparar ON × OFF).

## 3. Comandos Canônicos de Verificação
- **Baseline de Segurança:** `bash scripts/verify-baseline.sh`
- **Integridade do Harness:** `bash antigravity-prompts-v3/scripts/verify-harness.sh`
- **Typecheck:** `npx tsc --noEmit` (após P0)
- **Testes Unitários:** `npm run test:unit` (após P0/P1)
- **E2E Playwright:** `npx playwright test` (após P9)
