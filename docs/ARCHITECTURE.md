# ARCHITECTURE

Autor: **Claude Code** (2026-12-06). Decisões em `docs/DECISIONS.md` (D-002 a D-006).

## Stack
| Camada | Escolha | Por quê |
|---|---|---|
| Build | **Vite** + **TypeScript** (strict) | Build estático rápido para Cloudflare Pages; sem servidor. |
| UI | **React 19** | Mesma linguagem do original (Next.js/React): componentes portáveis para o app real. |
| Rotas | **React Router 7** (data mode, `createBrowserRouter`, rotas `lazy`) | Code-splitting por página; espelha as rotas do original 1:1. |
| Estilo | **Tailwind CSS v4** (`@tailwindcss/vite`) + tokens em CSS custom properties | Tokens únicos (`src/styles/tokens.css`) consumidos por utilitários e CSS autoral. CSS próprio para peças de direção de arte. |
| Motion | **GSAP** (core, ScrollTrigger, SplitText) + **Lenis** | Uma única biblioteca de animação (sem Motion/Framer em paralelo). Lenis só com `prefers-reduced-motion: no-preference` e ponteiro fino. |
| 3D | **Three.js** (shader de pontos próprio), carregado sob demanda | Só no hero (anel Φ). Fallback SVG estático sem WebGL / reduced-motion / `saveData`. |
| Transições | **View Transitions API** (`document.startViewTransition` via `viewTransition` do React Router) | Progressive enhancement: sem suporte = navegação normal. |
| Fontes | `@fontsource-variable/bricolage-grotesque`, `@fontsource/instrument-serif` | Mesmas famílias do original, self-hosted, OFL. |
| Deploy | **Cloudflare Pages** (projeto `omnis-redesign`, `*.pages.dev`) | Gratuito; `_redirects` com fallback SPA; `_headers` com cache e CSP. |

Sem backend. Sem Supabase/LiveKit de produção. Sem coleta de credenciais.

## Estrutura (implementada — Claude Code, 2026-12-06)
```
src/
  main.tsx                 # bootstrap + RouterProvider
  routes.tsx               # mapa de rotas (espelha omnis.gg); páginas lazy exportam `Component`
  styles/
    tokens.css             # design tokens (@theme + :root)
    index.css              # base, tipografia, grain, foco, View Transitions, reduced-motion
  lib/
    motion.ts              # GSAP (ScrollTrigger, SplitText), eases/durações, useGsap, Lenis condicional
    useNow.ts              # relógio React (contagens regressivas, status pelo relógio)
  data/
    types.ts               # contratos (Debate, Creator, Game, Reel, Room, Member…)
    sources/snapshot/      # dados públicos capturados de omnis.gg (capturedAt)
    sources/mock/          # dados fictícios — sempre `isMock: true`, exibidos com <DemoBadge/>
    index.ts               # ÚNICO ponto de integração: getDebates, getStageStatus, getCreators… + helpers BRT
  components/
    brand/                 # PhiMark, Wordmark, Owl (SVG traçado do logo oficial)
    layout/                # Shell, Header, Ticker, MobileMenu, Footer
    ui/                    # DiscordCTA, ButtonLink, Tag, DemoBadge
    auth/                  # AuthDialog (demo, D-007)
    debate/                # Duel, Countdown, When, StatusTag, DebateDialog
    home/                  # Agora (hero; SVG + three.js lazy em agora-gl.ts)
    pending/               # página provisória das rotas da Fase 2
  pages/                   # um arquivo por rota
public/
  assets/original/         # originais intocados (ver docs/ASSETS.md)
  assets/brand/            # derivados (omnis-logo.svg, phi.svg)
  _redirects  _headers
```

## Rotas (paridade com o original)
`/` · `/comunidade` · `/debates` · `/esports` · `/esports/xadrez` · `/esports/valorant` · `/curtos` · `/curtos/:id` · `/calls` · `/calls/:room` · `/u/:handle` · Privacidade e Termos → links para as páginas originais em omnis.gg (rodapé) · `*` (404).
Diálogos: conta (demo), detalhe de debate, comentários/curtidas/compartilhar (curtos).

## Camada de dados
Funções síncronas em `src/data/index.ts` — as páginas importam só daqui:
```ts
getDebates(now?): Debate[]          // status calculado pelo relógio (statusAt): scheduled → live (2h30) → done
getUpcoming(now?): Debate[]
getStageStatus(now?): StageStatus   // live | opening-today | closed (+ next)
getCreators() getCommunity() getGames() getTickerPhrases()   // snapshot
getPresence() getRooms() getReels()                          // mock
brtTime/brtDay/brtLong/brtYMD…      // formatação America/Sao_Paulo
```
Para integrar o backend real, troque o corpo dessas funções (ou torne-as assíncronas com loaders do React Router) mantendo os tipos — ver `docs/INTEGRATION.md` (T-034).
- `snapshot`: dados que a própria OMNIS publica (agenda de debates, textos institucionais, modalidades) com `capturedAt`.
- `mock`: tudo que é UGC ou exige conta. Todo objeto mock tem `isMock: true`; a UI mostra `DemoBadge`.
- `api` (futuro): implementação que chama o backend original (Supabase RPC/REST, LiveKit) — ver `docs/INTEGRATION.md`.

## Performance (orçamento)
- JS inicial ≤ 120 kB gz (sem Three). Three + shader ≤ 160 kB gz, só no hero, `import()` após LCP.
- LCP ≤ 2,0 s em 4G móvel; CLS ≤ 0,05; INP ≤ 200 ms.
- Logo em SVG (< 10 kB) no lugar do WebP de 1,3 MB.
- Vídeos: `preload="none"` + poster; nada de autoplay fora da viewport.

## Acessibilidade
WCAG 2.2 AA: contraste, foco visível (anel em gradiente 2px + offset), alvos ≥ 24px (44px no mobile), skip link, landmarks, headings em ordem, `<dialog>` nativo, `aria-live` para relógio/estado do palco, animações desligáveis, sem informação só por cor (tese/antítese também por posição e rótulo).

## Navegadores
Chrome, Edge, Firefox, Safari (macOS/iOS 17+), Android Chrome. Features modernas sempre com fallback: View Transitions, `@starting-style`, WebGL, `color-mix()`.
