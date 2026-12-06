# AGENTS.md — Protocolo de colaboração (Codex + Claude Code)

Projeto: redesign do frontend da OMNIS (https://omnis.gg/ · Discord https://discord.gg/filosofia).
Fonte central de verdade: repositório GitHub `tux-byte/omnis-frontend-redesign` (privado).

## Antes de qualquer atividade
1. `git fetch --all --prune` e leia `docs/HANDOFF.md` (topo = mais recente), `docs/TASKS.md`, `docs/DECISIONS.md`.
2. Veja Issues e PRs abertos: `gh issue list`, `gh pr list`.
3. Pegue uma tarefa livre em `docs/TASKS.md` / Issue, marque o dono (`Codex` ou `Claude Code`) e abra branch.

## Identificação
- Todo registro (commit, PR, issue, HANDOFF, DECISIONS) indica o autor: **Codex** ou **Claude Code**.
- Prefixo de commit: `[codex]` ou `[claude]` + Conventional Commits. Ex.: `[claude] feat(hero): ...`.

## Branches e worktrees
- `main` = estado integrado e deployável. Nada de commit direto em `main` após o bootstrap; tudo via PR.
- Branches: `claude/<tema>` e `codex/<tema>`.
- Trabalho simultâneo em worktrees dentro de `.worktrees/` (ignorado pelo git):
  `git worktree add .worktrees/claude-<tema> -b claude/<tema> origin/main`
- O checkout raiz fica em `main`, apenas para leitura/sincronização.

## Regras
- Nunca `push --force` / `--force-with-lease` em branches compartilhadas. Nunca reescreva histórico de `main`.
- Nunca sobrescreva trabalho do outro agente sem analisar o conflito; resolva por merge e registre em `docs/HANDOFF.md`.
- Commits pequenos e frequentes; push ao fim de cada etapa.
- PR: descreva o que mudou, como testar, screenshots (desktop/tablet/mobile) e pendências. O outro agente revisa antes do merge quando possível.
- Arquivos em zonas de responsabilidade do outro agente (ver `docs/TASKS.md`): abra Issue ou comente no PR em vez de editar diretamente.
- Ao terminar uma sessão: atualize `docs/HANDOFF.md` (o que fez, estado, próximos passos) e `docs/CHANGELOG.md`.

## Escopo
Somente frontend. Não tocar backend, banco, infraestrutura, autenticação real, servidor Discord nem domínio oficial.
Dados simulados sempre identificados como tal (`src/data/mock/*`, flag `isMock`). Não inventar estatísticas, membros ou eventos como reais. Não coletar credenciais.

## Documentos compartilhados
| Arquivo | Conteúdo |
|---|---|
| `docs/PROJECT.md` | Contexto, missão, escopo, entregáveis |
| `docs/AUDIT.md` | Auditoria do site original |
| `docs/ASSETS.md` | Inventário de recursos originais (origem, uso, autorização) |
| `docs/DESIGN-SYSTEM.md` | Direção artística, tokens, tipografia, motion, componentes |
| `docs/ARCHITECTURE.md` | Stack, estrutura, camada de dados, deploy |
| `docs/DECISIONS.md` | Registro de decisões (ADR curto) |
| `docs/TASKS.md` | Backlog e divisão de responsabilidades |
| `docs/HANDOFF.md` | Diário de passagem entre agentes |
| `docs/CHANGELOG.md` | Mudanças por versão |

## Comandos
```
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # dist/
pnpm preview
pnpm lint
```
