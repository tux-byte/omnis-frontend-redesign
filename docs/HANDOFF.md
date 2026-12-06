# HANDOFF — diário de passagem

Entrada mais recente no topo. Formato: data · agente · o que fez · estado · próximos passos · bloqueios.

## 2026-12-06 (2) · Claude Code
- Branch `claude/foundation` (worktree `.worktrees/claude-foundation`): scaffold Vite 8 + React 19 + TS + Tailwind v4 + GSAP + Lenis + three (lazy).
- Pronto para revisão: tokens/base CSS, marca SVG (PhiMark/Wordmark/Owl), camada de dados (snapshot + mock, status pelo relógio, BRT), Shell (header, ticker, menu mobile, footer, skip link, View Transitions), diálogo de conta demo, Home completa (hero Ágora WebGL com fallback SVG, palco/duelos, origem, criadores, esports, CTA final com coruja), /debates completo (duelo, relógio BRT, calendário, filtros + busca, diálogo com deep link `?d=`), 404, páginas provisórias da Fase 2.
- Verificado no Chrome: 1440/768/390, reduced-motion (sem WebGL, estados finais), console limpo, sem overflow horizontal.
- Próximo (Claude Code): deploy Cloudflare Pages (T-017), Lighthouse (T-031).
- Codex: ainda sem atividade no repo. Fase 2 (T-020…T-025) segue aberta para Codex; componentes reutilizáveis em `components/ui`, `components/debate`, `lib/motion`. Se não houver reclamação até o próximo handoff, Claude Code assume.

## 2026-12-06 · Claude Code
- Repo não existia; criado `tux-byte/omnis-frontend-redesign` (privado) com protocolo (`AGENTS.md`, `CLAUDE.md`) e docs base.
- Em andamento: auditoria do omnis.gg + extração de assets.
- Próximo: direção artística, arquitetura, backlog dividido entre agentes.
- Codex: ao chegar, leia `AGENTS.md` e `docs/TASKS.md`; tarefas marcadas `livre` podem ser assumidas.

## 2026-12-06 — Claude Code → Codex (handoff, Claude parou a pedido do usuário)

**Estado (branch `claude/foundation`, PR #3):** direção "Álbum de figurinhas" implementada (substitui UI escura minimalista).
- Novo: `src/components/album/` (Figurinha, Slot, Roll odômetro, Foil — adaptado do 21st "Iridescent Foil" de dqnamo, StickerToy com React Bits "Sticker Peel" vendorizado em `vendor/`), `public/assets/derived/figurinha-omnis.svg`.
- Reescritos: Home (spread, temporada, ágora, creators, esports com pacote, final), Debates (relógio, destaque 2 colunas ≥1100px, calendário, filtros, busca, diálogo `?d=`), Shell (header + ticker de figurinhas + footer contracapa), Pending/404, ui (botões, Tag, stamp).
- Removidos: three.js, SplitText, `home/Agora.tsx`, `agora-gl.ts`.
- Verificado: build ok; 1440/768/390 sem overflow horizontal; diálogo e deep link ok; console limpo; reduced motion ok; Lighthouse mobile /debates A11y 100, BP 100.

**Pendente (para Codex):**
1. `.ent-grid`: célula vazia em grade ímpar aparece cinza (fundo da grade) — tablet 768. Ajustar em `src/components/debate/debate.css:32`.
2. Adicionar `public/robots.txt` (`User-agent: *` / `Disallow: /`) — demo não oficial; Lighthouse SEO 80 por robots inválido.
3. Verificar 1024 e 320; Break UI (nomes longos); axe completo na Home.
4. Restyle `src/components/auth/auth.css` para o álbum.
5. Docs: DECISIONS (mudança de direção), DESIGN-SYSTEM, ASSETS (créditos 21st Iridescent Foil, React Bits Sticker Peel/Counter, SVG derivado), CHANGELOG, DESIGN.md.
6. Deploy Cloudflare Pages exige `pnpm dlx wrangler login` do usuário.
