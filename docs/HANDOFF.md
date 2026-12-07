# HANDOFF — Diário de Passagem Multiagente

Entrada mais recente no topo. Formato: `data · agente · o que fez · estado · próximos passos · bloqueios`.

---

## 2026-12-06 (3) · Antigravity/Carbon → Antigravity/Neon & Antigravity/Hydrogen
- **Branch / Worktree**: `carbon/architecture-direction` (worktree `.worktrees/carbon-architecture`, ramificada de `origin/claude/foundation` `76ddde6` sem tocar em código de UI e preservando `.worktrees/claude-foundation` intacta).
- **O que foi feito (Exclusivamente Arquitetura, Auditoria e Direção Criativa)**:
  1. **Inventário real de ambiente (`docs/SKILLS.md`)**: localizadas e lidas em disco todas as skills instaladas (`caveman`, `ponytail`, `graphify`, `creative-direction`, `impeccable`, `taste-skill`, `frontend-design`, `high-end-visual-design`, `frontend-ui-engineering`, `editorial-design`, `visual-composition`, `typography`, `emil-design-eng`, `apple-design`, `brand-design`, `accessibility-engineering`, `animate`, `choreograph`, `animation-performance`, `review-animations`, `gestures`, `gsap-plugins`, `gsap-scrolltrigger`, `break-ui`), além de execução real do **Graphify AST** (`233 nós, 565 arestas, 8 comunidades`). Documentada a restrição do PowerShell 5.1 Windows (usar sempre `.cmd`: `pnpm.cmd`, `npx.cmd`, `axe.cmd`, `lighthouse.cmd`).
  2. **Auditoria crítica profunda no navegador (`docs/VALIDATION.md`)**: inspecionados `http://localhost:5173` (`1440`, `1024`, `768`, `390`, `320`) e `https://omnis.gg` (todas as rotas). Catalogados 12 defeitos objetivos (`BUG-01` a `BUG-12`), incluindo contraste crítico `1,19:1` no número `00` da figurinha `00 OMNIS` coberta por fundo opaco, células cinzas órfãs em `.ent-grid`, corte horizontal no `MobileMenu` em `320px`, falha de `Escape` em deep link `/debates?d=...`, download abortado de `6,5 MB` (`valorant_background_omnis.mp4`) na Home, `AuthDialog` no estilo antigo e perda da `Instrument Serif`.
  3. **Consolidação da Direção "Almanaque Colecionável da Ágora — Edição de Luxo High-Ticket" (`docs/DESIGN-SYSTEM.md`, `docs/DECISIONS.md` `D-008` a `D-015`, `docs/ARCHITECTURE.md`)**: proporção 85/15 entre papéis nobres (`ink`/`paper`) e chapas litográficas, restauração da tensão `Bricolage` condensada × `Instrument Serif` itálica, física 3D especular `CollectorCard3D`, gravura `<EngravedPlate />`, foley Web Audio opt-in (`sound.ts`), `SplitText` + `DrawSVG` no hero, `BoosterPack` rasgável (`Draggable`), `CommandPalette` (`Ctrl+K`), `CollectionTracker` (`0/6`), Dossiê Tático Ouro com Radar 5v5 em `/esports/valorant`, Puzzle "Mate da Madrugada" em `/esports/xadrez`, Visor Lenticular em `/curtos` e Simulador "Palco Ao Vivo" em `/calls` — zero dependências npm extras (usando plugins gratuitos já presentes em `gsap@3.15.1`).
  4. **Plano de Execução Atômico (`docs/EXECUTION-PLAN.md` e `docs/TASKS.md`)**: 14 tarefas (`T-101` a `T-114`) divididas em 4 ondas com isolamento estrito de arquivos entre **Neon** e **Hydrogen**.
- **Próximos passos imediatos (Ordem de Entrada)**:
  1. Integrar este PR de arquitetura em `claude/foundation` e `claude/foundation` (PR #3) em `main` — **ou**, para começar imediatamente sem esperar merge, ramificar a partir de `origin/carbon/architecture-direction`.
  2. **Onda 1**: **Hydrogen** executa `T-101` e `T-102` → em seguida **Neon** executa `T-103`.
  3. **Onda 2**: **Neon** executa `T-104` em paralelo com **Hydrogen** em `T-105` e `T-106`.
  4. **Onda 3**: **Neon** executa `T-107`, `T-108` (`/esports/valorant` showpiece!) e `T-109` em paralelo com **Hydrogen** em `T-110` e `T-111`.
  5. **Onda 4**: **Neon** executa `T-112` → **Hydrogen** executa `T-113` e `T-114`.
- **Bloqueios**: nenhum para código/testes locais; apenas `T-114` (deploy final Cloudflare Pages) requer sessão autenticada no `wrangler` (`pnpm.cmd dlx wrangler login` caso ainda não autenticado).

---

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

---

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
