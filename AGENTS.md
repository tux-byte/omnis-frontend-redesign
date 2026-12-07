# AGENTS.md — Protocolo de Colaboração Multiagente

Projeto: redesign do frontend da **OMNIS** (`https://omnis.gg/` · Discord `https://discord.gg/filosofia`).
Fonte central de verdade: repositório GitHub privado `tux-byte/omnis-frontend-redesign`.

---

## 1. Papéis e Identificação dos Agentes

Todo registro no repositório (commit, PR, Issue, `docs/HANDOFF.md`, `docs/DECISIONS.md`, `docs/CHANGELOG.md`) **deve** declarar explicitamente o agente autor:

| Agente | Prefixo de Commit | Prefixo de Branch | Papel no Projeto |
|---|---|---|---|
| **Antigravity/Carbon** | `[carbon]` | `carbon/<tema>` | Arquiteto de Software, Diretor Criativo, Especialista UI/UX e Líder Técnico. Define direção artística consolidada, design system, arquitetura, auditoria crítica e plano atômico de execução. Não implementa código de UI na fase de arquitetura. |
| **Antigravity/Neon** | `[neon]` | `neon/<id>-<tema>` | Executor Sênior de Experiência, Design System Tátil, Componentes Interativos Complexos e Coreografia de Motion (`GSAP`, `View Transitions`, WebGL/Foil, fluxos multi-aba e feed vertical). |
| **Antigravity/Hydrogen** | `[hydrogen]` | `hydrogen/<id>-<tema>` | Executor de Estrutura, Hardening, Camada de Dados Tipada, Correções Cirúrgicas de CSS/A11y/SEO, Páginas Estruturadas, Stress Test (`Break-UI`), Auditoria Automatizada (`axe`/`Lighthouse`) e Deploy Cloudflare Pages. |
| **Claude Code** | `[claude]` | `claude/<tema>` | Autor do bootstrap do repositório, auditoria inicial de `omnis.gg`, extração de assets e implementação da fundação + protótipo inicial "Álbum de figurinhas" (PR #3). |
| **Codex** | `[codex]` | `codex/<tema>` | Agente colaborador previsto no protocolo inicial (Issue #2). Deve seguir `docs/EXECUTION-PLAN.md` caso assuma tarefas livres. |

Formato obrigatório de commit: `[<agente>] <tipo>(<escopo>): <descrição curta em pt-BR ou en>` (Conventional Commits).
Exemplos:
- `[carbon] docs(architecture): consolidate almanaque direction and execution plan`
- `[hydrogen] fix(debates): eliminate empty gray cell in ent-grid and fix deep-link Escape`
- `[neon] feat(curtos): implement vertical lenticular feed with comments and sticker picker`

---

## 2. Antes de Qualquer Atividade (Checklist Obrigatório de Sessão)

1. Sincronize referências remotas: `git fetch --all --prune`.
2. Leia na ordem:
   - `docs/HANDOFF.md` (topo = entrada mais recente)
   - `docs/DECISIONS.md` (especialmente `D-008` a `D-014`)
   - `docs/DESIGN-SYSTEM.md` (contrato visual "Almanaque Colecionável da Ágora")
   - `docs/SKILLS.md` (skills obrigatórias da sessão + caminhos reais no Windows)
   - `docs/EXECUTION-PLAN.md` (especificação exata da sua tarefa `T-101`…`T-114`)
   - `docs/VALIDATION.md` (critérios de aceite e testes obrigatórios antes do PR)
3. Verifique PRs e Issues abertos: `gh pr list --state open`, `gh issue list --state open`.
4. Ative as **skills obrigatórias de toda sessão** (`caveman`, `ponytail`, `graphify`) e leia integralmente os arquivos `SKILL.md` listados na sua tarefa em `docs/EXECUTION-PLAN.md` **antes** de editar qualquer arquivo.
5. Marque sua tarefa como `doing` e registre seu agente em `docs/TASKS.md` na sua branch.

---

## 3. Branches, Worktrees e Linhagem Git

- `main` = estado integrado, validado e deployável. **Proibido** commit direto em `main`; toda alteração entra via Pull Request.
- O checkout raiz (`C:\Users\fferc\Documents\Claude Code - Projects\OMNIS - FrontEnd`) permanece sempre em `main` apenas para leitura e sincronização.
- Todo trabalho acontece em **worktrees isoladas** dentro de `.worktrees/` (diretório ignorado pelo Git):
  ```powershell
  # Enquanto o PR #3 (claude/foundation) e o PR de arquitetura (carbon/architecture-direction) não estiverem mergeados em main,
  # crie sua worktree a partir de origin/carbon/architecture-direction (que contém claude/foundation + documentação consolidada):
  git fetch --all --prune
  git worktree add .worktrees/hydrogen-t101 -b hydrogen/t101-foundation-fixes origin/carbon/architecture-direction

  # Após o merge da fundação e da arquitetura em main, ramifique sempre de origin/main:
  git worktree add .worktrees/neon-t104 -b neon/t104-home-debates-polish origin/main
  ```
- **Nunca** toque ou sobrescreva uma worktree ativa de outro agente (ex.: `.worktrees/claude-foundation` contém `.claude/launch.json` local não rastreado — preserve intacto).

---

## 4. Nota Operacional Crítica para Windows PowerShell 5.1

Neste ambiente Windows, a política `ExecutionPolicy` bloqueia wrappers `.ps1` (`pnpm.ps1`, `npx.ps1`, `npm.ps1`, `lighthouse.ps1`, `axe.ps1`).
Sempre invoque os binários `.cmd` explicitamente quando estiver em PowerShell:
```powershell
pnpm.cmd install
pnpm.cmd dev --port 5173 --strictPort
pnpm.cmd lint
pnpm.cmd build
npx.cmd shadcn@latest --help
lighthouse.cmd http://localhost:5173 --only-categories=accessibility,performance,best-practices,seo --output=json
axe.cmd http://localhost:5173
```

---

## 5. Regras Inegociáveis de Colaboração e Qualidade

1. **Proibido `git push --force` ou `--force-with-lease`** em qualquer branch compartilhada. Nunca reescreva histórico publicado.
2. **Preserve o histórico**: nunca apague entradas anteriores em `docs/HANDOFF.md`, `docs/DECISIONS.md` ou `docs/CHANGELOG.md`. Adicione novas entradas no topo (`HANDOFF`, `CHANGELOG`) ou ao final (`DECISIONS` sequencial `D-NNN`).
3. **Isolamento de arquivos por onda**: respeite rigorosamente a matriz de propriedade de arquivos em `docs/EXECUTION-PLAN.md` para evitar conflitos entre **Neon** e **Hydrogen**. Se precisar alterar um arquivo sob responsabilidade de outra tarefa em paralelo, documente em `docs/HANDOFF.md` e abra comentário no PR/Issue.
4. **Zero improvisação estética**: todas as decisões de paleta, tipografia, superfícies, grid, motion e estados já estão travadas em `docs/DESIGN-SYSTEM.md` e `docs/EXECUTION-PLAN.md`. Não reintroduza estética SaaS genérica, dark-neon vazio, glassmorphism, emojis como ícones ou componentes fora do mundo do álbum.
5. **Escopo estritamente frontend**: não tocar backend, Supabase de produção, LiveKit real, servidor Discord oficial nem domínio `omnis.gg`.
6. **Honestidade de dados**: dados públicos capturados usam `provenance: { source: 'snapshot', capturedAt: '2026-12-06' }`; qualquer dado ilustrativo usa `isMock: true` e exibe `<DemoBadge provenance={{ source: 'mock' }} />`. Nunca inventar nomes de membros reais, depoimentos, patrocinadores ou estatísticas como se fossem oficiais. Nenhuma credencial é coletada (`AuthDialog` desabilitado por contrato `D-007` / `D-013`).
7. **Fechamento de sessão e PR**:
   - Rode todos os gates de `docs/VALIDATION.md` (`pnpm.cmd lint`, `pnpm.cmd build`, verificação visual em `1440`, `1024`, `768`, `390` e `320`, `prefers-reduced-motion`, console zero erros).
   - Atualize `docs/HANDOFF.md`, `docs/TASKS.md` e `docs/CHANGELOG.md`.
   - Abra Pull Request descrevendo objetivo, arquivos alterados, evidências de teste/screenshots por viewport e pendências.

---

## 6. Mapa de Documentos Compartilhados

| Arquivo | Papel no Repositório |
|---|---|
| `AGENTS.md` | Protocolo oficial de colaboração entre Carbon, Neon, Hydrogen, Claude Code e Codex |
| `CLAUDE.md` | Notas específicas de sessão para o Claude Code |
| `PRODUCT.md` | Contexto durável de produto, público, posicionamento e compromissos de marca |
| `docs/PROJECT.md` | Missão executiva, escopo, entregáveis e barra de qualidade |
| `docs/AUDIT.md` | Auditoria original de `https://omnis.gg` (DOM, rede, Lighthouse, mapa de rotas) |
| `docs/ASSETS.md` | Inventário e proveniência de todos os recursos originais, derivados e códigos adaptados |
| `docs/DESIGN-SYSTEM.md` | Direção criativa consolidada ("Almanaque Colecionável da Ágora"), tokens, tipografia, motion e componentes |
| `docs/ARCHITECTURE.md` | Stack real, árvore de diretórios, rotas, camada de dados, grafo AST (Graphify) e deploy |
| `docs/DECISIONS.md` | Registro histórico de decisões arquiteturais e criativas (`D-001` a `D-014`) |
| `docs/SKILLS.md` | Inventário auditado de skills, MCPs, CLIs e referências locais com caminhos exatos |
| `docs/EXECUTION-PLAN.md` | Especificação técnica e criativa completa das tarefas `T-101`…`T-114` para Neon e Hydrogen |
| `docs/VALIDATION.md` | Auditoria crítica da implementação atual (PR #3) + protocolo objetivo de validação e QA |
| `docs/TASKS.md` | Backlog mestre (histórico `T-001`…`T-035` + ondas ativas `T-101`…`T-114`) |
| `docs/HANDOFF.md` | Diário cronológico reverso de passagem entre todos os agentes |
| `docs/CHANGELOG.md` | Histórico de entregas por agente |
| `docs/INTEGRATION.md` | *(Gerado em `T-113`)* Guia de substituição de `src/data/` pelos endpoints reais da OMNIS |
| `docs/compare/` | *(Gerado em `T-113`)* Comparativos visuais e técnicos antes (`omnis.gg`) vs depois (demo) |
