# ARCHITECTURE — Arquitetura de Software da OMNIS Frontend

Histórico:
- **v1 (`2026-12-06`)**: **Claude Code** — arquitetura base SPA + dados snapshot/mock.
- **v2 (`2026-12-06`)**: auditada, atualizada para a realidade pós-`76ddde6` ("Almanaque Colecionável da Ágora") e expandida para as Fases 2–4 por **Antigravity/Carbon** (`D-008` a `D-014`).

---

## 1. Stack Tecnológica Real (Auditada em `package.json`)

| Camada | Tecnologia & Versão | Papel Arquitetural | Observações Críticas |
|---|---|---|---|
| Build & Bundler | **Vite** `^8.4.1` + **TypeScript** `^7.0.2` (`strict`) | Build estático veloz com code-splitting automático por rota | No PowerShell 5.1 Windows, invocar sempre `pnpm.cmd` (política de scripts `.ps1`). |
| UI Runtime | **React** `^19.3.1` + `react-dom` | Árvore declarativa com `StrictMode` e portabilidade direta para o app Next.js oficial da OMNIS | Evitar dependências externas pesadas de UI (`ponytail` rule); usar HTML5 nativo (`<dialog>`, `<details>`, `<table>`). |
| Roteamento | **React Router** `^8.5.3` (`createBrowserRouter`, `lazy`) | Espelha 1:1 o mapa público de `https://omnis.gg` com `viewTransition` nativo | Cada página exporta `export function Component()` para carregamento sob demanda. |
| Estilização | **Tailwind CSS** `^4.3.5` (`@tailwindcss/vite`) + **CSS Autoral Modular** | Tokens centralizados em `src/styles/tokens.css` (`@theme` + `:root`) consumidos por folhas dedicadas por domínio | Baixa especificidade, zero `!important` fora do reset `prefers-reduced-motion`, zero CSS-in-JS em runtime. |
| Motion & Scroll | **GSAP** `^3.15.1` (`ScrollTrigger`) + **Lenis** `^1.3.30` | Coreografia de entrada única (`once: true`) via `useGsap` (`gsap.context()`); smooth scroll apenas em `pointer: fine` sem `reduced-motion` | **Proibido instalar `framer-motion` / `motion`** (`D-003`).Nota: `SplitText` e `three.js` foram **removidos** em `76ddde6` (`D-008`). |
| Shader Tátil | **WebGL2 Puro** (`StickerPeel.tsx`, lazy) | Exclusivamente no adesivo destacável `StickerToy` na Home (`1` único contexto WebGL) | Degrada silenciosamente para `<img src="/assets/derived/figurinha-omnis.svg">` sem WebGL2 ou sob `prefers-reduced-motion`. |
| Tipografia | `@fontsource-variable/bricolage-grotesque` `^5.3.0` + `@fontsource/instrument-serif` `^5.3.0` | Self-hosted (zero requisições ao Google Fonts, zero layout shift de rede externa) | Licenças SIL OFL 1.1. |
| Hospedagem | **Cloudflare Pages** (`omnis-redesign.pages.dev`) | Deploy estático da pasta `dist/` com `_redirects` SPA, `_headers` de segurança/cache e `robots.txt` de bloqueio | Estritamente demonstração não oficial; jamais apontar para `omnis.gg`. |

---

## 2. Mapa Estrutural do Código (Grafo AST via Graphify + Arquitetura Alvo)

### 2.1 Diagnóstico Estrutural Real (`Graphify` — 233 nós AST, 565 arestas, 8 comunidades)
A extração estrutural executada por **Antigravity/Carbon** sobre `claude/foundation` identificou os **8 nós centrais (*God Nodes*)** de maior acoplamento no projeto:
1. `src/pages/Home.tsx → Component()` (grau 23) — orquestra todos os primitivos do álbum, debates e mídia.
2. `src/components/ui/ui.tsx → DiscordCTA()` (grau 17) — eixo principal de conversão em todas as páginas e diálogos.
3. `src/components/pending/Pending.tsx → Pending()` (grau 14) — atualmente acoplado às 5 páginas provisórias da Fase 2 (será zerado ao final da Onda 3, quando todas as páginas reais assumirem).
4. `src/components/debate/Duel.tsx → Confronto()` (grau 12) e `Entry()` (grau 10) — núcleo compartilhado entre `/` e `/debates`.
5. `src/pages/Debates.tsx → Component()` (grau 12) — agenda interativa, calendário BRT, filtros e deep link `?d=`.
6. `src/components/album/Figurinha.tsx → Slot()` (grau 11) e `Figurinha()` — tijolos visuais universais do sistema.
7. `src/components/brand/Brand.tsx → PhiMark()` (grau 11) — identidade vetorial transversal.

**Regra arquitetural derivada do grafo:** alterações nos módulos de alto grau (`Figurinha.tsx`, `Duel.tsx`, `ui.tsx`, `src/data/index.ts`) ocorrem **exclusivamente na Onda 1 (`T-101`, `T-102`, `T-103`)**, estabilizando os contratos antes que as páginas independentes das Ondas 2 e 3 (`Comunidade`, `Esports*`, `Curtos`, `Calls`, `Perfil`) os consumam em paralelo.

### 2.2 Árvore de Diretórios Alvo Completa

```text
public/
  assets/
    original/                  # IMUTÁVEL: branding, icons, images, videos, fonts capturados de omnis.gg
    brand/                     # omnis-logo.svg, phi.svg
    derived/                   # figurinha-omnis.svg
  _headers                     # Cache imutável em /assets/* + CSP/nosniff/X-Robots-Tag
  _redirects                   # /* /index.html 200 (Cloudflare Pages SPA fallback)
  robots.txt                   # [NOVO T-101] User-agent: * / Disallow: / (corrige SEO/indexação da demo)

src/
  main.tsx                     # Bootstrap React 19 StrictMode + RouterProvider (+ DevDataSwitcher condicional em DEV)
  routes.tsx                   # [ATUALIZADO T-107] Rotas lazy 1:1 com omnis.gg (Esports separado em 3 módulos)
  styles/
    tokens.css                 # [ATUALIZADO T-103] Design tokens (@theme + :root)
    index.css                  # Base tipográfica, foco visível, grão SVG estático, View Transitions, reduced-motion
  lib/
    motion.ts                  # GSAP + ScrollTrigger, eases/durações, useGsap, Lenis condicional
    useNow.ts                  # Relógio reativo (1000ms) para BRT e status ao vivo
    tabs.ts                    # [NOVO T-105/T-107] Helper leve de WAI-ARIA tablist (roving tabindex + ArrowLeft/Right/Home/End)
  data/
    types.ts                   # [EXPANDIDO T-102] Todos os contratos TypeScript (Debate, Community, Chess*, Valorant*, Reel*, Room, MemberProfile…)
    index.ts                   # [EXPANDIDO T-102] ÚNICO ponto de leitura de dados + seletores BRT + switch ?data=worst em DEV
    sources/
      snapshot/index.ts        # Dados públicos reais capturados de omnis.gg em 2026-12-06
      mock/index.ts            # [EXPANDIDO T-102] Mocks ricos rotulados (isMock: true) para Fase 2
      mock/worst.ts            # [NOVO T-102] Dataset adversarial Break-UI (nomes extremos, 0/1 itens, contagens grandes)
  components/
    brand/
      Brand.tsx  paths.ts      # PhiMark, Wordmark, Owl
    album/
      Figurinha.tsx            # [ATUALIZADO T-101/T-103] Figurinha (+ EngravedPlate SVG), Slot, Roll, Lenticular (suporte hoverOnly)
      AlbumFolio.tsx           # [NOVO T-103] Cabeçalho editorial numerado de seção/página do almanaque
      Foil.tsx                 # Filme holográfico de 5 camadas (21st.dev adaptado)
      StickerToy.tsx           # [ATUALIZADO T-103] Bandeja WebGL2 destacável sem sobreposição de legenda
      album.css                # Estilos das superfícies [data-surface], figurinhas, slots, foil, fólio e lombada
      vendor/
        StickerPeel.tsx  .css  # Shader WebGL2 vendorizado (React Bits)
    ui/
      ui.tsx  ui.css           # DiscordCTA, ButtonLink, Tag, DemoBadge, ícones SVG utilitários (LockGlyph, ShareGlyph…)
    layout/
      Shell.tsx  layout.css    # [ATUALIZADO T-101] Header + Ticker unificados no scroll, MobileMenu blindado 320px, Footer contracapa
    auth/
      AuthDialog.tsx  auth.css # [ATUALIZADO T-105] Modal "Passaporte OMNIS" em data-surface="paper" (D-007 / D-013)
    debate/
      Duel.tsx  debate.css     # [ATUALIZADO T-101/T-104] Confronto, Entry, DebateDialog, Countdown, .ent-grid sem sobra cinza
    home/
      home.css                 # [ATUALIZADO T-104] Layout da Home (spread com lombada, temporada, ágora, criadores, pacote esports, fecho)
    dev/
      DevDataSwitcher.tsx      # [NOVO T-113] Seletor dev-only (?data=default|worst|empty|one) para QA Break-UI
    pending/
      Pending.tsx  pending.css # Mantido apenas como fallback de segurança até todas as rotas estarem ativas
  pages/
    Home.tsx                   # [ATUALIZADO T-104] /
    Debates.tsx  debates.css   # [ATUALIZADO T-104] /debates (+ ?d=<slug>)
    Comunidade.tsx  comunidade.css         # [IMPLEMENTADO T-106] /comunidade
    Esports.tsx  esports.css               # [IMPLEMENTADO T-107] /esports
    EsportsXadrez.tsx  xadrez.css          # [IMPLEMENTADO T-107] /esports/xadrez
    EsportsValorant.tsx  valorant.css      # [IMPLEMENTADO T-108] /esports/valorant
    Curtos.tsx  curtos.css                 # [IMPLEMENTADO T-109] /curtos e /curtos/:id
    Calls.tsx  calls.css                   # [IMPLEMENTADO T-110] /calls e /calls/:room
    Perfil.tsx  perfil.css                 # [IMPLEMENTADO T-111] /u/:handle
    NotFound.tsx                           # [REFINADO T-105] * (404 "Aporia")
```

---

## 3. Mapa Completo de Rotas e Paridade com `https://omnis.gg`

| Rota | Módulo Lazy | Modo (`impeccable`) | Comportamento e Paridade Obrigatória |
|---|---|---|---|
| `/` | `pages/Home.tsx` *(eager no bundle raiz para LCP imediato)* | Persuade | Spread de capa + Confronto da semana + Slot 000 + StickerToy, Temporada, Ágora/Frentes, Criadores, Pacote Esports, Fecho "Complete o álbum". |
| `/comunidade` | `pages/Comunidade.tsx` | Read / Persuade | Hero `O que é a OMNIS`, métricas snapshot (`2.945 membros` · `Semanal`), texto integral de origem, painel interativo `Quem está online` (mock + estado vazio) e as 6 Frentes com links internos. |
| `/debates` | `pages/Debates.tsx` | Operate | Relógio BRT em tempo real, destaque do próximo/atual, calendário mensal clicável, abas (`Próximos`, `Concluídos`, `Todos`), busca sem acentos (`useDeferredValue`), modal `DebateDialog` sincronizado com `?d=<id>`. |
| `/esports` | `pages/Esports.tsx` | Persuade / Operate | Banner visitante (`Modo visualização` → abre `AuthDialog`), 4 placas de modalidade (`Xadrez` Ao vivo, `Valorant` Inscrições abertas, `Counter-Strike` e `Brawl Stars` Em manutenção). |
| `/esports/xadrez` | `pages/EsportsXadrez.tsx` | Operate | Clube de Xadrez com 3 abas acessíveis: `Torneios` (estado vazio + card `Perfil do jogador` Chess.com visitante + `Próximos eventos`), `Rankings` (filtros `Rápido`, `Blitz`, `Bullet`, `Clássico` + tabela mock rotulada), `Histórico` (filtros status + ordenação + tabela/estado vazio + `Resumo de torneios`). |
| `/esports/valorant` | `pages/EsportsValorant.tsx` | Experience / Persuade | Edição tática dourada (`--plate-gold`), vídeo hero otimizado, banner `Modo visualização`, métricas (`5v5`, `Tier 3`, `6 Vagas`), 6 slots interativos (`01 Duelista`…`06 Reserva`) com detalhes da função e CTA bloqueado abrindo `AuthDialog`. |
| `/curtos` e `/curtos/:id` | `pages/Curtos.tsx` | Experience / Operate | `/curtos` redireciona via `<Navigate replace>` para o primeiro item (`/curtos/c-01`). Player vertical `9:16` com navegação cima/baixo (botões, teclado `ArrowUp`/`ArrowDown`, swipe), mudo, curtida com contador local, gaveta de comentários com envio em memória + seletor de figurinhas de reação da OMNIS, e diálogo de compartilhamento. |
| `/calls` e `/calls/:room` | `pages/Calls.tsx` | Operate | Hero `Calls & palco.` + nota de privacidade WebRTC/LiveKit (`omnis.gg/privacy-policy#calls`), 2 cards de palco (`Debate Stage` e `Ao vivo` com equalizador CSS), 4 salas da comunidade (`Chamada 1`…`4`) com gate `Só para logados` (`AuthDialog`). Acesso direto a `/calls/debate-stage` quando fechado redireciona para `/calls` com aviso contextual; quando `live`, exibe visão do palco. |
| `/u/:handle` | `pages/Perfil.tsx` | Read / Operate | Perfil de colecionador com banner, figurinha avatar, status de presença, bio, botão `Mensagem` (`AuthDialog`), selo `<DemoBadge />` e 4 abas (`Tudo`, `Textos`, `Fotos`, `Vídeos`) + fallback elegante para qualquer `:handle` inexistente na lista mock. |
| `/privacy-policy`, `/terms-of-service` | Links externos no `Footer` / `Calls` | — | Apontam diretamente para os documentos jurídicos oficiais em `https://omnis.gg/privacy-policy` e `https://omnis.gg/terms-of-service` (nunca reescrever termos legais em uma demo não oficial). |
| `*` | `pages/NotFound.tsx` | Persuade | Página 404 temática (*"Aporia — você chegou a um lugar sem resposta"*) com `Slot 404` e retorno para `/` ou Discord. |

---

## 4. Camada de Dados e Isolamento de Backend (`src/data/`)

**Regra de ouro:** nenhum componente ou página importa diretamente de `src/data/sources/*`. Toda leitura passa exclusivamente pelas funções públicas de `src/data/index.ts`.

### 4.1 Contratos Expandidos (`src/data/types.ts` — especificados em `T-102`)
Além dos contratos existentes (`Provenance`, `Debate`, `Creator`, `CommunityInfo`, `Game`, `Member`, `Room`, `Reel`, `StageStatus`), `types.ts` passa a exportar:
- `CommunityFrontDetail`: `{ id: string; name: string; tag: string; summary: string; ctaLabel: string; to?: string; externalHref?: string; tone: 'violet' | 'cyan' | 'paper' | 'ink' | 'foil'; provenance: Provenance }`
- `ChessTimeControl`: `'rapido' | 'blitz' | 'bullet' | 'classico'`
- `ChessRankingEntry`: `{ rank: number; handle: string; displayName: string; rating: number; delta: number; gamesPlayed: number; timeControl: ChessTimeControl; isMock: true }`
- `ChessTournamentRecord`: `{ id: string; name: string; status: 'ongoing' | 'finished' | 'cancelled'; position: number | null; points: number | null; startsAt: string; timeControl: ChessTimeControl; isMock: true }`
- `ValorantRoleSlot`: `{ slotNumber: string; id: 'duelista' | 'iniciador' | 'controlador' | 'sentinela' | 'flex' | 'reserva'; role: string; state: 'open' | 'filled'; summary: string; agentsExample: string[]; requirements: string[]; provenance: Provenance }`
- `ReelComment`: `{ id: string; authorHandle: string; authorName: string; text: string; stickerId?: string; createdAtRelative: string; isMock: true }`
- `ReactionSticker`: `{ id: string; code: string; label: string; tone: 'violet' | 'cyan' | 'paper' | 'foil' }`
- `ReelItem` *(estende `Reel`)*: adiciona `handle: string`, `publishedRelative: string`, `expiresInDays: number`, `videoSrc?: string`, `tags: string[]`, `initialComments: ReelComment[]`.
- `MemberProfile` *(estende `Member`)*: adiciona `bio: string`, `joinedLabel: string`, `favoriteFront: string`, `stickersCount: number`, `posts: { id: string; kind: 'text' | 'photo' | 'video'; title?: string; body: string; mediaSrc?: string; createdAtRelative: string; likes: number }[]`.

### 4.2 Modo de Stress Test `Break-UI` (Exclusivo `import.meta.env.DEV`)
Em desenvolvimento (`import.meta.env.DEV`), `src/data/index.ts` inspeciona `new URLSearchParams(window.location.search).get('data')`:
- ausente ou `'default'` → retorna `snapshot` + `mock` padrão.
- `'worst'` → retorna fixtures extremas de `src/data/sources/mock/worst.ts` (nomes compostos de 60+ caracteres, handles sem hífen de 32 caracteres, debatedores com `stance` de 180 caracteres, `1` único item para validar pluralização, contagens `9.999`).
- `'empty'` → retorna listas filtráveis vazias (`debates = []`, `presence = []`, `chessRankings = []`) para inspecionar todos os *empty states*.
- `'one'` → retorna exatamente `1` registro em cada coleção para validar singular/plural e grades de 1 item.

Em produção (`import.meta.env.PROD`), o ramo `worst/empty/one` é eliminado por dead-code elimination (tree-shaking do Vite), mantendo `0 bytes` extras no bundle final.

---

## 5. Orçamentos de Performance, Segurança e Deploy

### 5.1 Orçamento Rigoroso de Performance
- **JS inicial (rota `/` comprimida em gzip)**: `≤ 110 kB gz` (excluindo o chunk assíncrono de `StickerPeel`).
- **Chunk lazy `StickerPeel`**: `≤ 20 kB gz`, carregado após o primeiro paint somente quando há WebGL2 e `prefers-reduced-motion: no-preference`.
- **CSS total**: `≤ 25 kB gz`.
- **LCP (4G móvel simulado)**: `≤ 2,0 s` · **CLS**: `≤ 0,03` · **INP**: `≤ 150 ms`.
- **Contextos WebGL simultâneos**: máximo absoluto `1` em todo o aplicativo (`StickerToy` na Home).
- **Mídia de vídeo**: `valorant_background_omnis.mp4` (`6,5 MB`) **nunca** faz download automático na Home; na rota `/esports/valorant` usa `preload="metadata"` + poster imediato (`34 kB`).

### 5.2 Segurança, Privacidade e Indexação (`public/_headers`, `public/_redirects`, `public/robots.txt`)
- `public/robots.txt`:
  ```txt
  User-agent: *
  Disallow: /
  ```
  *(No Cloudflare Pages, arquivos físicos na raiz de `dist/` têm precedência sobre a regra `/* /index.html 200` de `_redirects`, corrigindo a falha de SEO detectada pelo Lighthouse.)*
- `public/_headers`: mantém `X-Robots-Tag: noindex, nofollow`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()` e `Cache-Control: public, max-age=31536000, immutable` em `/assets/*`.
- Nenhuma chamada externa de rede em runtime: zero analytics de terceiros, zero Google Fonts externo, zero chamadas a `omnis.gg` ou Supabase em tempo de execução.
