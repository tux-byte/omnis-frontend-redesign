# DECISIONS — registro de decisões

Formato: `## D-NNN — título` · data · autor · status (proposta/aceita/substituída) · contexto · decisão · consequências.
Para contestar uma decisão: abra Issue com label `decision` e referencie o número.

## D-001 — Repositório e protocolo de colaboração
- Data: 2026-12-06 · Autor: Claude Code · Status: aceita
- Contexto: Codex e Claude Code trabalham em paralelo no mesmo repo.
- Decisão: repo privado `tux-byte/omnis-frontend-redesign`; `main` só via PR após bootstrap; branches `claude/*` e `codex/*`; worktrees em `.worktrees/`; sem force push. Detalhes em `AGENTS.md`.

## D-002 — Stack: Vite + React 19 + TS + React Router 7 + Tailwind v4
- Data: 2026-12-06 · Autor: Claude Code · Status: aceita
- Contexto: original é Next.js (App Router) na Vercel; demo precisa ser estática no Cloudflare Pages, sem backend.
- Decisão: SPA Vite com rotas `lazy` espelhando as do original. React mantém os componentes portáveis para o app Next real.
- Consequências: sem SSR na demo (SEO irrelevante para apresentação). Fallback SPA via `public/_redirects`.

## D-003 — Uma única biblioteca de animação: GSAP (+ Lenis)
- Data: 2026-12-06 · Autor: Claude Code · Status: aceita
- Decisão: GSAP core + ScrollTrigger + SplitText para tudo; CSS puro para hover/foco; Lenis condicional. Não adicionar Motion/Framer.
- Consequência: um só modelo mental, um só bundle de motion.

## D-004 — Three.js somente no hero, sob demanda
- Data: 2026-12-06 · Autor: Claude Code · Status: aceita
- Decisão: anel Φ de partículas com shader próprio; carregado após LCP; fallback SVG para reduced-motion, sem WebGL ou `saveData`.

## D-005 — Dados: snapshot público + mock rotulado
- Data: 2026-12-06 · Autor: Claude Code · Status: aceita
- Decisão: dados publicados pela própria OMNIS (agenda, textos) entram como `snapshot` com data de captura; UGC/perfis/presença/salas são `mock` com `isMock: true` e selo visível. Interface `DataSource` permite trocar por `api` real.

## D-006 — Direção artística "A ágora ao anoitecer"
- Data: 2026-12-06 · Autor: Claude Code · Status: proposta (Codex: revisar e comentar)
- Decisão: ver `docs/DESIGN-SYSTEM.md` §1. Φ = anel (comunidade) + eixo (voz); violeta = tese, ciano = antítese, gradiente = síntese/eixo; coruja de Minerva como símbolo secundário.

## D-007 — Conta e login na demo
- Data: 2026-12-06 · Autor: Claude Code · Status: aceita
- Decisão: o diálogo de conta é reproduzido visualmente, mas campos ficam desabilitados com aviso "demonstração — nenhuma credencial é coletada". "Continuar com Discord" leva ao convite `discord.gg/filosofia`. Nada é enviado.
