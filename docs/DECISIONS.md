# DECISIONS — registro de decisões

Formato: `## D-NNN — título` · data · autor · status (proposta/aceita/substituída) · contexto · decisão · consequências.
Para contestar uma decisão: abra Issue com label `decision` e referencie o número.

## D-001 — Repositório e protocolo de colaboração
- Data: 2026-12-06 · Autor: Claude Code · Status: aceita
- Contexto: Codex e Claude Code trabalham em paralelo no mesmo repo.
- Decisão: repo privado `tux-byte/omnis-frontend-redesign`; `main` só via PR após bootstrap; branches `claude/*` e `codex/*`; worktrees em `.worktrees/`; sem force push. Detalhes em `AGENTS.md`.
