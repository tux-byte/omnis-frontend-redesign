# EXECUTION-PLAN — Plano Mestre High-Ticket para Neon & Hydrogen

Autor: **Antigravity/Carbon** (Arquiteto de Software, Diretor Criativo & Líder Técnico) · Data: `2026-12-06`
Destinatários de execução: **Antigravity/Neon** e **Antigravity/Hydrogen** (compatível também com **Codex** e **Claude Code**).
Nível exigido: **Estúdio Internacional High-Ticket (Awwwards SOTD / Stripe Press / Studio Freight / Linear)**. Zero estética genérica, zero improviso pelo executor.

---

## 1. Regras Operacionais Rápidas para Neon e Hydrogen

1. **Base de código inicial**: crie sua worktree a partir de `origin/carbon/architecture-direction` (que contém integralmente o código do PR #3 `claude/foundation` + toda esta arquitetura), ou de `origin/main` assim que os PRs #3 e de arquitetura forem integrados:
   ```powershell
   git fetch --all --prune
   git worktree add .worktrees/neon-t103 -b neon/t103-luxury-primitives origin/carbon/architecture-direction
   ```
2. **PowerShell 5.1 no Windows**: use **sempre** `.cmd` (`pnpm.cmd`, `npx.cmd`, `axe.cmd`, `lighthouse.cmd`). Nunca encadeie comandos com `&&` ou `||` (use `;` e verifique `$LASTEXITCODE`).
3. **Zero pacotes npm novos**: `gsap@3.15.1` já está instalado em `package.json` e inclui **gratuitamente** em `node_modules/gsap/`: `ScrollTrigger`, `Flip`, `SplitText`, `Draggable`, `InertiaPlugin`, `DrawSVGPlugin`, `MorphSVGPlugin`, `CustomEase`, `Observer` e `ScrambleTextPlugin`. Registre sempre com `gsap.registerPlugin(...)` no topo de `src/lib/motion.ts`.
4. **Skills obrigatórias em TODA sessão**: antes de editar qualquer arquivo, leia via `read_file`:
   - `C:\Users\fferc\.claude\skills\caveman\SKILL.md`
   - `C:\Users\fferc\.claude\skills\ponytail\SKILL.md`
   - `C:\Users\fferc\.claude\skills\graphify\SKILL.md` (mapa AST já documentado em `docs/ARCHITECTURE.md` §2.1)
   - Mais as skills específicas listadas na sua tarefa abaixo.

---

## 2. Grafo de Ondas e Isolamento de Arquivos (Zero Conflito de Merge)

```mermaid
flowchart TD
  subgraph W1["ONDA 1 — Fundação, Dados & Primitivos de Luxo"]
    T101["T-101 (Hydrogen): Bugs Críticos, .ent-grid, 320px, SEO"]
    T102["T-102 (Hydrogen): Contratos Fase 2 + Mocks + Break-UI"]
    T103["T-103 (Neon): Tokens Editoriais, Card 3D, EngravedPlate, Som Foley"]
    T101 --> T103
  end

  subgraph W2["ONDA 2 — Shell Global, Home Cinematográfica & Debates Flip"]
    T104["T-104 (Neon): Hero SplitText/DrawSVG + BoosterPack Rasgável + Home/Debates Flip"]
    T105["T-105 (Hydrogen): Passaporte AuthDialog + CommandPalette Ctrl+K + CollectionTracker"]
    T106["T-106 (Hydrogen): /comunidade Manifesto Scrub + Anel de Presença Vivo"]
    T103 --> T104
    T102 --> T105
    T102 --> T106
    T103 --> T106
  end

  subgraph W3["ONDA 3 — Showpieces Interativos (Esports, Curtos, Calls, Perfil)"]
    T107["T-107 (Neon): /esports Hub + /esports/xadrez (3 Abas + Puzzle Mate em 1)"]
    T108["T-108 (Neon): /esports/valorant Dossiê Ouro + Radar 5v5 + 6 Vagas Flip"]
    T109["T-109 (Neon): /curtos Visor Lenticular 9:16 + Explosão Φ + Stickers"]
    T110["T-110 (Hydrogen): /calls Console de Estúdio + Equalizador + Simulador Ao Vivo"]
    T111["T-111 (Hydrogen): /u/:handle Cromo Público 3D + 4 Abas"]
    T104 --> T107
    T107 --> T108
    T104 --> T109
    T105 --> T110
    T105 --> T111
  end

  subgraph W4["ONDA 4 — Coreografia Final, QA Adversarial & Deploy"]
    T112["T-112 (Neon): Polimento Global GSAP/ViewTransitions & Auditoria Motion"]
    T113["T-113 (Hydrogen): Stress Test Break-UI + axe + Lighthouse + INTEGRATION.md"]
    T114["T-114 (Hydrogen): Build Final, CSP Headers & Deploy Cloudflare Pages"]
    T108 --> T112
    T109 --> T112
    T110 --> T112
    T111 --> T112
    T112 --> T113
    T113 --> T114
  end
```

---

## 3. Especificações Detalhadas por Tarefa (`T-101` a `T-114`)

---

### `T-101` — Hardening de Fundação, Correção de `.ent-grid`, Mobile `320px`, Deep-Link `Escape` e `robots.txt`
- **Modelo recomendado**: **Hydrogen**
- **Dependências**: nenhuma (primeira tarefa a rodar sobre `carbon/architecture-direction`).
- **Objetivo**: eliminar os 6 defeitos estruturais e de acessibilidade de alta/média prioridade (`BUG-01` parcial, `BUG-02`, `BUG-03`, `BUG-04`, `BUG-05`, `BUG-06`, `BUG-11`) antes do polimento estético da Onda 1.
- **Arquivos envolvidos**:
  - `public/robots.txt` *(criar)*
  - `index.html`
  - `src/components/debate/debate.css`
  - `src/components/debate/Duel.tsx`
  - `src/components/layout/layout.css`
  - `src/components/layout/Shell.tsx`
  - `src/components/album/Figurinha.tsx`
  - `src/components/album/album.css`
- **Componentes**: `Shell`, `Header`, `MobileMenu`, `DebateDialog`, `Entry`, `Figurinha`, `Roll`.
- **Referências visuais**: `docs/VALIDATION.md` §1.3 (`BUG-01` a `BUG-11`).
- **Layout e comportamento**:
  1. `public/robots.txt`: bloquear indexação de demo com sintaxe válida (`User-agent: *` / `Disallow: /`).
  2. `index.html`: atualizar `<meta name="theme-color" content="#120d1a" />` e cores inline do `<noscript>` (`#120d1a` fundo, `#f4efe6` texto).
  3. `.ent-grid` (`debate.css`): substituir `gap: 1.5px; background: color-mix(...)` por **bordas colapsadas por célula** usando `box-shadow` ou `border` para que células vazias em contagens ímpares (`3` ou `5` itens em `1440px`/`768px`, `8` itens em `3` colunas em `1024px`) fiquem **100% da cor `--bg` da página**, sem retângulo cinza.
  4. `Header` + `Ticker` (`layout.css`): quando `.hdr[data-hidden="true"]`, recolher `translate: 0 -100%` (escondendo header **e** ticker juntos, sem deixar o ticker solto no topo).
  5. `MobileMenu` (`layout.css` + `Shell.tsx`): elevar `z-index` para `calc(var(--z-header) - 1)` cobrindo o ticker (ou ocultar `.tk` quando `menuOpen === true`); em `≤ 380px`, `.mm .btn` usa `width: 100%; white-space: normal; text-align: center; padding-inline: 1rem; font-size: var(--text-sm)` eliminando 100% do corte `"ENTRAR NO DISCO..."` em `320px`. Aumentar `.hdr-acct` e `.hdr-burger` para `44px × 44px`.
  6. Alvo `.hit` (`debate.css`): adicionar `display: inline-flex; align-items: center; min-height: 24px` para cumprir WCAG 2.5.8 mesmo em títulos de 1 palavra (`"Aborto"`).
  7. `DebateDialog` (`Duel.tsx`): garantir fechamento por `Escape` mesmo quando aberto direto via URL `/debates?d=...` (sem ativação prévia do usuário no documento), ouvindo `onCancel={(e) => { e.preventDefault(); onClose() }}` + listener `keydown` de fallback em documento quando `debate !== null`. Restaurar foco ao elemento acionador ao fechar.
  8. `Roll` (`Figurinha.tsx` + `Home.tsx`): nunca renderizar `"0.000"` como texto estático caso o elemento ainda não tenha cruzado `threshold: 0.4`; reduzir `threshold` de `useSeen` para `0.15` com `rootMargin: "0px 0px -5% 0px"` e garantir espaço antes de `<span>membros no Discord</span>`.
  9. `.fig-n` (`album.css`): aplicar pílula de contraste (`padding: 0.14em 0.34em; border-radius: 4px; background: rgb(18 13 26 / 0.86); color: var(--color-paper)`) também em `.fig[data-tone="foil"] .fig-n` e quando houver `img`/`video` na placa, eliminando o contraste `1,19:1`.
- **Medidas, cores e tipografia**: botões de ícone do header `44×44px`; `.hit` `min-height: 24px`; `theme-color` `#120d1a`; borda colapsada `1px solid var(--rule-color, color-mix(in srgb, var(--ink) 20%, transparent))`.
- **Animações**: recolhimento unificado do header `translate var(--dur-base) var(--ease-out)`.
- **Skills obrigatórias**: `caveman`, `ponytail`, `accessibility-engineering` (`C:\Users\fferc\.agents\skills\accessibility-engineering\SKILL.md`), `frontend-ui-engineering` (`C:\Users\fferc\.claude\skills\frontend-ui-engineering\SKILL.md`).
- **MCPs e ferramentas**: `pnpm.cmd`, subagente `browser` (`Model: "flash"`).
- **Exemplo de código (`.ent-grid` sem célula cinza em `src/components/debate/debate.css`)**:
  ```css
  .ent-grid {
    --grid-rule: color-mix(in srgb, var(--ink) 20%, transparent);
    list-style: none;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
    background: transparent;
    border-top: 1.5px solid var(--grid-rule);
    border-left: 1.5px solid var(--grid-rule);
  }
  .ent-grid > li {
    display: grid;
    background: var(--bg);
    border-right: 1.5px solid var(--grid-rule);
    border-bottom: 1.5px solid var(--grid-rule);
  }
  ```
- **Critérios objetivos de aprovação**:
  - `GET /robots.txt` retorna `User-agent: *` + `Disallow: /` com HTTP `200`.
  - Zero células cinzas órfãs em `/debates` (`Próximos` e `Concluídos`) em `1440px` e `768px`, e na Home em `1024px`.
  - Abrir `http://localhost:5173/debates?d=biblia-adulterada` direto e apertar `Escape` fecha o modal na primeira tentativa e limpa `?d=`.
  - `MobileMenu` aberto em `320×568` tem `scrollWidth <= innerWidth` e botão Discord 100% legível.
- **Testes**: `pnpm.cmd lint`, `pnpm.cmd build` e verificação via subagente `browser` em `1440`, `1024`, `768`, `390` e `320`.

---

### `T-102` — Expansão da Camada de Dados Tipada (Mocks Ricos da Fase 2 + Fixtures `Break-UI`)
- **Modelo recomendado**: **Hydrogen**
- **Dependências**: nenhuma (pode rodar em paralelo com `T-101`, pois toca apenas `src/data/**`).
- **Objetivo**: fornecer contratos TypeScript completos e dados `snapshot`/`mock` realistas (sem inventar pessoas reais) para todas as páginas das Ondas 2 e 3 (`/comunidade`, `/esports/xadrez`, `/esports/valorant`, `/curtos`, `/calls`, `/u/:handle`, `CommandPalette`), além do dataset adversarial `?data=worst|empty|one` (`D-014`).
- **Arquivos envolvidos**:
  - `src/data/types.ts`
  - `src/data/sources/snapshot/index.ts`
  - `src/data/sources/mock/index.ts`
  - `src/data/sources/mock/worst.ts` *(criar)*
  - `src/data/index.ts`
- **Componentes**: camada pura de dados e seletores TypeScript.
- **Referências visuais**: dados reais auditados em `docs/AUDIT.md` e `docs/ARCHITECTURE.md` §4.
- **Instruções técnicas**:
  1. Em `src/data/types.ts`, adicionar todas as interfaces de `docs/ARCHITECTURE.md` §4.1 (`CommunityFrontDetail`, `ChessTimeControl`, `ChessRankingEntry`, `ChessTournamentRecord`, `ChessPuzzle`, `ValorantRoleSlot`, `ReelComment`, `ReactionSticker`, `ReelItem`, `MemberProfile`, `SearchIndexItem`).
  2. Em `src/data/sources/snapshot/index.ts`, adicionar:
     - `communityFronts`: as 6 frentes ofinais (`Debates`, `Filosofia`, `Esports`, `Competição`, `Comunidade`, `Lifestyle`) com resumo fiel ao texto de `omnis.gg` e rotas internas correspondentes (`/debates`, `/comunidade#manifesto`, `/esports`, `/esports/xadrez`, `/calls`, Discord).
     - `valorantRoles`: as 6 vagas reais verificadas em `omnis.gg/esports/valorant` (`01 Duelista`, `02 Iniciador`, `03 Controlador`, `04 Sentinela`, `05 Flex`, `06 Reserva`), todas `state: 'open'`, modalidade `5v5`, circuito `Tier 3`, requisitos táticos e exemplos de função.
  3. Em `src/data/sources/mock/index.ts` (todos com `isMock: true`):
     - `presence`: 6 perfis arquetípicos filosóficos/gamers (`@socratico`, `@aporia`, `@dialetica`, `@gambito`, `@minerva`, `@estoico`) distribuídos em `in-call`, `online`, `idle` — **nunca usar nomes de usuários reais de `omnis.gg` em mocks fictícios**.
     - `memberProfiles`: fichas completas para esses 6 handles + gerador de fallback determinístico `getProfileByHandle(handle)` para que qualquer URL `/u/qualquer-coisa` renderize uma ficha válida de visitante/membro demo sem quebrar.
     - `chessRankings`: 8 entradas por ritmo (`rapido`, `blitz`, `bullet`, `classico`) com ratings realistas (`1050` a `2240`), deltas (`+18`, `-6`, `0`) e `isMock: true`.
     - `chessHistory`: 4 torneios demo (`Arena Blitz de Madrugada #12`, `Suíço Filosófico Rápido`, etc.) cobrindo status `finished` e `cancelled` (`ongoing` vazio por padrão para refletir estado real, mas testável no filtro).
     - `chessPuzzle`: 1 problema tático clássico de Mate em 1 ("Gambito da Coruja": Brancas jogam `Dh7#` ou `Tf8#`, coordenadas simples em matriz `8x8` com posição FEN simplificada, dica filosófica e solução validada).
     - `reels`: 5 curtos verticais demonstrativos (`c-01` a `c-05`), usando vídeos locais (`omni.mp4`) e cartões tipográficos animados de cortes de debates reais do snapshot (`Ateísmo × Teísmo`, `Punição vs. Reabilitação`, `A moral é absoluta?`, `Xadrez de Madrugada`, `Line-up Valorant`), com comentários iniciais e `reactionStickers` (`NÃO LARPA`, `CHANGE MY MIND`, `GG`, `APORIA`, `XEQUE`).
  4. Em `src/data/sources/mock/worst.ts`: criar variações extremas realistas seguindo a skill `break-ui` (nomes de 65 caracteres como `"Aleksandra Albuquerque-Montenegro de Bragança"`, handle `@bartholomew_fitzgerald_philosophia_omnis`, `stance` de 220 caracteres, contagens `0`, `1` e `14.892`).
  5. Em `src/data/index.ts`: expor `getDataMode()` (lendo `?data=` apenas quando `import.meta.env.DEV`), seletores tipados para todas as novas coleções e `searchAgora(query: string): SearchIndexItem[]` para alimentar a `CommandPalette` (`Ctrl+K`).
- **Skills obrigatórias**: `caveman`, `ponytail`, `break-ui` (`C:\Users\fferc\.claude\skills\break-ui\SKILL.md`), `frontend-ui-engineering`.
- **MCPs e ferramentas**: `pnpm.cmd lint`, `pnpm.cmd build`.
- **Critérios objetivos de aprovação**: `pnpm.cmd lint` passa com `strict: true` sem nenhum `any`; zero nomes reais inventados em `mock/`; `import.meta.env.DEV` isola `worst.ts` do bundle de produção.
- **Testes**: `pnpm.cmd lint` e verificação do tamanho do bundle em `pnpm.cmd build`.

---

### `T-103` — Primitivos "Edição de Luxo": Tokens Editoriais, Física 3D Especular (`CollectorCard3D`), `<EngravedPlate />`, `<AlbumFolio />` e Motor Acústico `sound.ts`
- **Modelo recomendado**: **Neon**
- **Dependências**: `T-101` (para não conflitar em `Figurinha.tsx` e `album.css`).
- **Objetivo**: elevar radicalmente a qualidade tátil dos tijolos visuais do álbum para patamar *high-ticket* (`D-009`, `D-015`). Cada figurinha passa a parecer papel couché laminado real com relevo 3D, gravura Guilloché vetorial e foley acústico opcional.
- **Arquivos envolvidos**:
  - `src/styles/tokens.css`
  - `src/styles/index.css`
  - `src/lib/motion.ts`
  - `src/lib/sound.ts` *(criar)*
  - `src/components/album/AlbumFolio.tsx` *(criar)*
  - `src/components/album/Figurinha.tsx`
  - `src/components/album/StickerToy.tsx`
  - `src/components/album/album.css`
- **Componentes**: `AlbumFolio`, `EngravedPlate`, `Figurinha` (com `interactive3d`), `StickerToy`, `sound` engine.
- **Medidas, cores e tipografia**:
  - Em `tokens.css`: ajustar `--color-faint: #968ba8` (garante `≥ 4,65:1` sobre `ink-3`), adicionar `--color-rule-paper: #cfc2ad` e `--spine-shadow: linear-gradient(90deg, rgb(18 13 26 / 0.22) 0%, rgb(18 13 26 / 0.04) 38%, transparent 100%)`.
  - Em `index.css`: adicionar textura estática sutil de grão de papel impresso em `body::after` (`position: fixed; inset: 0; z-index: 99; pointer-events: none; opacity: 0.032` com `<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" />` inline data-URI SVG — custo zero de repaint). Garantir `.fig-note` mínimo `0.75rem` (`12px`) e `.fig-name` com `overflow-wrap: break-word; hyphens: auto` (remover `overflow-wrap: anywhere` que partia sílabas curtas).
  - Em `album.css`: adicionar `[data-surface="ink-2"]` (`--bg: var(--color-ink-2); --ink: var(--color-paper); --ink-2: var(--color-mute); --slot-bg: #100b18; --slot-line: var(--color-line-2)`).
  - Em `StickerToy.tsx` + `album.css`: corrigir `BUG-10` transformando `.toy` em `display: grid; grid-template-rows: 1fr auto; gap: 8px` para que `.toy-hint` (`"ARRASTE E DESCOLE"`) fique em sua própria faixa abaixo do canvas/SVG, **nunca** colidindo com a base da figurinha.
- **Animações e Física 3D**:
  1. Em `src/lib/motion.ts`: registrar os plugins gratuitos do GSAP 3.15 já instalados:
     ```ts
     import { Flip } from 'gsap/Flip'
     import { SplitText } from 'gsap/SplitText'
     import { Draggable } from 'gsap/Draggable'
     import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
     import { Observer } from 'gsap/Observer'
     import { CustomEase } from 'gsap/CustomEase'
     gsap.registerPlugin(ScrollTrigger, Flip, SplitText, Draggable, DrawSVGPlugin, Observer, CustomEase)
     export { gsap, ScrollTrigger, Flip, SplitText, Draggable, DrawSVGPlugin, Observer, CustomEase }
     ```
  2. **Física 3D em `Figurinha.tsx`**: adicionar prop opcional `interactive3d?: boolean` (ativa por padrão em `size="l"` e cards clicáveis quando `(hover: hover) and (pointer: fine)` e `!prefersReducedMotion()`):
     - No `onPointerMove`, calcular `(x, y)` normalizados `[-0.5, 0.5]` e alimentar `gsap.quickTo(faceEl, 'rotationY', { duration: 0.35, ease: 'power3.out' })(x * 16)` e `rotationX(-y * 13)`, além de atualizar `--glare-x` e `--glare-y` direto em `faceEl.style` (zero `setState`!).
     - No `onPointerLeave`, retornar suavemente a `0` (`duration: 0.65, ease: 'expo.out'`) e tocar `sound.playPaperFlip()` sutil no `onPointerEnter`.
     - Adicionar camada `.fig-sheen` especular anisotrópica sobre toda figurinha 3D e chanfro lateral de papel (`box-shadow` em camadas).
  3. **`<EngravedPlate />` em `Figurinha.tsx`**: quando `art` não for passado, renderizar um SVG de gravura editorial atrás do monograma (2 círculos concêntricos pontilhados + eixo `Φ` em `stroke="currentColor" strokeOpacity="0.16"` + 4 marcas de corte `L` nos cantos + categoria opcional em micro-tipo) e extrair iniciais usando `Intl.Segmenter('pt-BR', { granularity: 'grapheme' })` ignorando apelidos entre parênteses para não gerar iniciais quebradas.
  4. **`<AlbumFolio page="02" title="Temporada de debates" meta="6/8 coladas" />` (`AlbumFolio.tsx`)**: barra editorial no topo de cada seção com fio superior `1.5px`, numeral `PÁG. 02` em `.num`, seção central e metadado à direita.
  5. **`src/lib/sound.ts` (Motor Foley Web Audio)**:
     ```ts
     class SoundEngine {
       private ctx: AudioContext | null = null
       private enabled = false // SEMPRE inicia desligado (WCAG 1.4.2)

       isEnabled() { return this.enabled }
       toggle() {
         this.enabled = !this.enabled
         if (this.enabled && !this.ctx && typeof AudioContext !== 'undefined') {
           this.ctx = new AudioContext()
         }
         if (this.enabled && this.ctx?.state === 'suspended') this.ctx.resume()
         try { sessionStorage.setItem('omnis-sound', this.enabled ? '1' : '0') } catch {}
         if (this.enabled) this.playTick()
         return this.enabled
       }
       playTick() {
         if (!this.enabled || !this.ctx) return
         const t = this.ctx.currentTime
         const osc = this.ctx.createOscillator()
         const g = this.ctx.createGain()
         osc.frequency.setValueAtTime(1650, t)
         osc.frequency.exponentialRampToValueAtTime(420, t + 0.012)
         g.gain.setValueAtTime(0.035, t)
         g.gain.exponentialRampToValueAtTime(0.0001, t + 0.014)
         osc.connect(g).connect(this.ctx.destination)
         osc.start(t); osc.stop(t + 0.015)
       }
       playStamp() {
         if (!this.enabled || !this.ctx) return
         const t = this.ctx.currentTime
         const osc = this.ctx.createOscillator()
         const g = this.ctx.createGain()
         osc.type = 'triangle'
         osc.frequency.setValueAtTime(92, t)
         osc.frequency.exponentialRampToValueAtTime(34, t + 0.055)
         g.gain.setValueAtTime(0.09, t)
         g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06)
         osc.connect(g).connect(this.ctx.destination)
         osc.start(t); osc.stop(t + 0.065)
       }
       playPaperFlip() { /* ruído branco curto 22ms filtrado em BiquadFilter bandpass 2200Hz, gain 0.025 */ }
       playFoilTear() { /* ruído filtrado sweep 1200Hz -> 4800Hz em 180ms + harmônico suave, gain 0.05 */ }
     }
     export const sound = new SoundEngine()
     ```
- **Skills obrigatórias**: `caveman`, `ponytail`, `creative-direction`, `editorial-design`, `typography`, `emil-design-eng`, `apple-design`, `gsap-plugins` (`C:\Users\fferc\.claude\skills\gsap-plugins\SKILL.md`).
- **MCPs e ferramentas**: `pnpm.cmd`, subagente `browser`.
- **Critérios objetivos de aprovação**: zero re-renders React ao mover o mouse sobre `Figurinha` 3D; `.toy-hint` sem sobreposição; gravura `<EngravedPlate />` visível e elegante nos debatedores; `sound` inicia `false` sem emitir áudio não solicitado.
- **Testes**: `pnpm.cmd lint`, `pnpm.cmd build` e inspeção visual no navegador em `1440px` e `390px`.

---

### `T-104` — Elevação Cinematográfica da `Home` e `/debates`: Hero `SplitText` + `DrawSVG`, `BoosterPack` Rasgável e Inspeção `Flip` 3D Frente/Verso
- **Modelo recomendado**: **Neon**
- **Dependências**: `T-103`.
- **Objetivo**: transformar `/` e `/debates` em peças dignas de *Site of the Day* no Awwwards, corrigindo a fadiga das paredes neon (`BUG-09`), o bug do foil oculto em `00 OMNIS` (`BUG-01`), o abort do vídeo de 6,5 MB (`BUG-07`), e adicionando 3 momentos-assinatura inesquecíveis.
- **Arquivos envolvidos**:
  - `src/components/album/BoosterPack.tsx` *(criar)*
  - `src/pages/Home.tsx`
  - `src/components/home/home.css`
  - `src/pages/Debates.tsx`
  - `src/pages/debates.css`
  - `src/components/debate/Duel.tsx`
  - `src/components/debate/debate.css`
- **Componentes**: `Home`, `BoosterPack`, `Debates`, `Confronto`, `Entry`, `DebateDialog`.
- **Layout, Superfícies e Composição (`D-009`, `D-010`)**:
  1. **Hero Spread (`Home.tsx` + `home.css`)**:
     - Restaurar `Instrument Serif` no H1: `<h1><span>think.</span> <span>play.</span> <em>debate.</em></h1>`.
     - Adicionar sombra central de lombada de livro (`--spine-shadow`) na junção entre `.plate` (esquerda) e `.page` (direita) em `≥ 960px`.
     - Atração magnética sutil entre `Slot 000` e `StickerToy`: ao passar o mouse sobre `Slot 000 ("FALTA VOCÊ")`, a bandeja `.toy` inclina `+4deg` na direção do slot e destaca a borda do slot com brilho ciano.
  2. **Reequilíbrio 85/15 das Seções da Home**:
     - Seção 2 (`Temporada de debates`): `data-surface="paper"` + `<AlbumFolio page="02" title="Temporada de debates" meta={`${got}/${debates.length} coladas`} />`.
     - Seção 3 (`A Ágora`): `data-surface="ink"` + `<AlbumFolio page="03" title="A Ágora" meta="discord.gg/filosofia" />` + *pull quote* filosófica em `Instrument Serif` itálico (`"A coruja de Minerva só levanta voo ao anoitecer."`).
     - Seção 4 (`Criadores — Nos vídeos`): mudar de parede `100vw` violeta chapada para **`data-surface="paper"`** com `<AlbumFolio page="04" title="Vozes & vídeos" meta="Conteúdo autoral" />`, moldura editorial de cromo duplo com tarja lateral `violet`, filtro tonal coeso (`contrast(1.06) saturate(0.92)`) nas fotos dos 2 criadores e grid equilibrado sem os 40% de buraco vazio à direita.
     - Seção 5 (`Esports — O Pacote`): mudar de parede `100vw` ciano para **`data-surface="ink-2"`** com faixa/selo superior `cyan` e o novo **`<BoosterPack />` interativo**. Na figurinha `E2 Valorant`, usar **`poster` estático (`valorant_background_poster.jpg`) por padrão** e carregar vídeo leve apenas em hover em `pointer: fine` sem `saveData` (`D-010` — elimina 100% do `net::ERR_ABORTED` de 6,5 MB!).
     - Seção 6 (`Complete o álbum` — Fecho): `data-surface="ink"`. **Correção crítica na figurinha `00 OMNIS`**: remover `<img src="omnis-logo-v2.webp" className="fin-logo" />` com caixa preta opaca! Em seu lugar, renderizar composição vetorial `<PhiMark owl />` + `<Wordmark />` **diretamente sobre o `<Foil>` transparente**, para que o prisma holográfico brilhe de verdade no cromo mais raro do álbum, com número `00` em pílula `#120d1a` / `#f4efe6` (`15,95:1` de contraste).
  3. **`/debates` + Verso Oficial do Cromo (`DebateDialog`)**:
     - Exibir selo de quantidade de tópicos (`3 tópicos`) nos cards `Entry` que possuem `d.topics.length > 0`.
     - No `DebateDialog`, estilizar como **"Verso Oficial de Cromo Colecionável"**: moldura pontilhada de segurança interna, código serial (`SÉRIE 2026 · Nº 06`), comparação lado a lado `Tese (Violeta) × Antítese (Ciano)`, carimbo dourado/ciano de vencedor popular e transição fluida com `Flip` / `@starting-style` + som `sound.playPaperFlip()`.
- **Animações de Assinatura**:
  - **Hero Load Choreography (`900ms` total, `once`)**:
    1. `0ms`: `DrawSVGPlugin` desenha `.plate-mark .phi-ring` e `.phi-owl path` (`drawSVG: "0% 0%" → "0% 100%"`, `1.05s expo.out`).
    2. `80ms`: `SplitText.create('.plate-h', { type: 'lines', mask: 'lines', autoSplit: true })` revela as 3 linhas subindo da máscara (`yPercent: 105 → 0`, `stagger: 0.07`, `0.65s expo.out`).
    3. `220ms`: figurinhas do confronto pousam com *slap* não-uniforme (`stagger: { amount: 0.14, ease: 'power2.out' }`).
  - **`<BoosterPack />` Rasgável (`BoosterPack.tsx`)**:
    - Envelope holográfico `<Foil>` central com tira superior picotada (`"ARRASTE OU CLIQUE PARA RASGAR"`).
    - `Draggable.create(stripRef, { type: 'x', bounds: { minX: 0, maxX: 220 }, onDrag: ..., onRelease: ... })`: ao puxar `> 45%` ou clicar no pacote (ou automaticamente via `ScrollTrigger` caso o usuário role além de `top 35%` sem abrir), a tira voa com inércia, toca `sound.playFoilTear()`, dispara flash prismático de `180ms` e abre as 4 figurinhas em leque (`Flip.from` / `expo.out`). Inclui botão discreto `"Reembalar pacote"` no rodapé da seção para replay!
- **Skills obrigatórias**: `caveman`, `ponytail`, `impeccable`, `visual-composition`, `editorial-design`, `choreograph`, `gsap-plugins`, `gsap-scrolltrigger`.
- **MCPs e ferramentas**: `pnpm.cmd`, subagente `browser`.
- **Critérios objetivos de aprovação**: zero requisições `ERR_ABORTED`; contraste de `00` em `00 OMNIS` `≥ 12:1`; `BoosterPack` abre por arraste, clique, teclado (`Enter`/`Space`) e fallback de scroll; `prefers-reduced-motion` mostra pacote já aberto com as 4 figurinhas nos slots.
- **Testes**: `pnpm.cmd lint`, `pnpm.cmd build` e teste interativo via subagente `browser` (arrastar pacote, clicar em debate, redimensionar `1440 → 390 → 320`).

---

### `T-105` — Shell Premium: Passaporte `AuthDialog`, `CommandPalette` (`Ctrl+K`), `CollectionTracker`, Toggle de Som & Página `404`
- **Modelo recomendado**: **Hydrogen**
- **Dependências**: `T-102`, `T-103`.
- **Objetivo**: unificar 100% dos diálogos e utilitários globais do `Shell` no universo do almanaque e adicionar dois recursos de produto *high-ticket*: o **Fichário Remissivo Instantâneo (`Ctrl+K`)** e o **Rastreador de Cromos Descobertos (`0/6`)** + **Toggle de Som Foley** no Header.
- **Arquivos envolvidos**:
  - `src/lib/collection.ts` *(criar)*
  - `src/lib/tabs.ts` *(criar — helper WAI-ARIA `tablist` reutilizável em `T-105`, `T-107`, `T-111`)*
  - `src/components/auth/AuthDialog.tsx`
  - `src/components/auth/auth.css`
  - `src/components/command/CommandPalette.tsx` *(criar)*
  - `src/components/command/command.css` *(criar)*
  - `src/components/layout/Shell.tsx`
  - `src/components/layout/layout.css`
  - `src/pages/NotFound.tsx`
  - `src/components/pending/pending.css`
- **Componentes**: `AuthDialog`, `CommandPalette`, `CollectionStamp`, `SoundToggle`, `NotFound`.
- **Layout e comportamento**:
  1. **`src/lib/collection.ts`**: hook + store leve (`useSyncExternalStore` + `sessionStorage` chave `omnis-collection-v1`) com 6 carimbos colecionáveis: `'peel' | 'debate' | 'pack' | 'chess' | 'valorant' | 'agora'`. Exporta `unlockStamp(id)` e `useCollection()`.
  2. **`src/lib/tabs.ts`**: helper acessível `onTabListKeyDown(e, tabs, current, onChange)` implementando `ArrowRight`, `ArrowLeft`, `Home` e `End` com foco automático na aba selecionada (`roving tabindex`: `tabIndex={selected ? 0 : -1}`).
  3. **Header (`Shell.tsx` + `layout.css`)**:
     - Adicionar botão lupa `Ctrl+K` (`aria-label="Buscar no almanaque (Ctrl+K)"`), botão `<SoundToggle />` (3 barrinhas SVG que animam suavemente quando `enabled === true`, `aria-pressed`) e pílula compacta `<CollectionStamp />` (`0/6` → ao clicar abre popover/resumo dos cromos descobertos; em `< 640px` move para dentro do `MobileMenu` e `Footer` para não apertar o header mobile!).
  4. **`CommandPalette` (`Ctrl+K` / `⌘K`)**:
     - `<dialog>` nativo em `data-surface="paper"` estilizado como **Fichário de Índice Remissivo** (`max-width: 580px`, **0ms de animação de abertura** conforme regra Raycast de `emil-design-eng`!).
     - Campo de busca instantâneo consultando `searchAgora(q)` (`T-102`), agrupado em `Debates`, `Páginas & Modalidades` e `Ações Rápidas` (`Entrar no Discord`, `Ativar/Desativar som tátil`). Setas `↑`/`↓` movem seleção ativa, `Enter` navega e fecha.
  5. **`AuthDialog` ("Passaporte / Ex-Libris OMNIS" — `D-007`, `D-013`)**:
     - Migrar de fundo escuro SaaS para `data-surface="paper"` (`#f4efe6`), borda interna pontilhada de passaporte, número `EX-LIBRIS · DEMO`, `role="tablist"` com `onTabListKeyDown` (`Entrar` / `Criar conta`), carimbo `.stamp` inclinado `"DEMONSTRAÇÃO · NENHUMA CREDENCIAL COLETADA"`, inputs `disabled` com contraste limpo e CTA principal `Continuar com Discord` (`https://discord.gg/filosofia`). Aceitar prop opcional `reason?: string` (ex.: `"Inscrição na vaga Controlador — Valorant"`) para contextualizar quando aberto pelas páginas de Esports/Calls!
  6. **`NotFound.tsx` (`404`)**: garantir `<h1>` único (`Aporia.`), `<em>` em `Instrument Serif`, `Slot 404` com `interactive3d` e links de retorno.
- **Skills obrigatórias**: `caveman`, `ponytail`, `accessibility-engineering`, `emil-design-eng`, `frontend-ui-engineering`.
- **MCPs e ferramentas**: `pnpm.cmd`, subagente `browser`.
- **Critérios objetivos de aprovação**: `Ctrl+K` abre instantaneamente em qualquer rota e navega por teclado; `AuthDialog` em papel couché com setas funcionando nas abas; header mobile em `320px` continua sem overflow.
- **Testes**: `pnpm.cmd lint`, `pnpm.cmd build` e passe de teclado completo via subagente `browser`.

---

### `T-106` — Página `/comunidade`: Manifesto Editorial Scrub, Anel Orbital de Presença Viva & As 6 Frentes
- **Modelo recomendado**: **Hydrogen** *(com atenção redobrada à tipografia editorial)*
- **Dependências**: `T-102`, `T-103`.
- **Objetivo**: construir `/comunidade` completa com paridade total com `omnis.gg/comunidade` (`O que é a OMNIS`, origem, `2.945` membros snapshot, `Quem está online`, `6 Frentes`, CTAs), elevada por um manifesto tipográfico e um diagrama orbital vivo da Ágora.
- **Arquivos envolvidos**:
  - `src/pages/Comunidade.tsx`
  - `src/pages/comunidade.css` *(criar)*
- **Componentes**: `Comunidade`, `AgoraPresenceRing`, `FrontsCatalog`.
- **Layout e comportamento**:
  1. **Dobra 1 — Prefácio (`data-surface="ink"`)**: `<AlbumFolio page="C1" title="Prefácio · Comunidade" meta="Desde a filosofia" />`, H1 `O que é a <em>OMNIS</em>` (`OMNIS` em `Instrument Serif` itálico), pitch oficial, placar duplo em `<Roll />` (`2.945` membros com `<DemoBadge provenance={c.members.provenance} />` + `Semanal` debates ao vivo dom 20h BRT) e texto integral de origem em coluna editorial (`max-width: 64ch`, `font-size: var(--text-lg)`). Ao montar a página, chama `unlockStamp('agora')`.
  2. **Dobra 2 — Citação Dialética (`data-surface="paper"`)**: faixa editorial enxuta (`padding-block: clamp(56px, 8vw, 96px)`) com pergunta socrática em `Instrument Serif` (`clamp(2rem, 4vw, 3.75rem)`) revelada suavemente no scroll (sem jamais criar os `5.500px` de vazio preto do site antigo!).
  3. **Dobra 3 — "Quem está na Ágora agora" (`data-surface="ink-2"`)**:
     - Paridade com `Quem está online` de `omnis.gg` + selo obrigatório `<DemoBadge provenance={{ source: 'mock' }} />`.
     - **Componente Premium `<AgoraPresenceRing />`**: à esquerda, um anel `Φ` vetorial onde os 6 membros mock orbitam como fichas numeradas sobre o círculo (status `in-call` em ciano pulsante discreto, `online` em papel, `idle` em violeta suave); à direita, a grade de mini-figurinhas clicáveis levando a `/u/:handle` + botão segmented `"Com membros (Demo)" / "Simular pátio vazio"` (exibindo o estado vazio autêntico: *"Ninguém online neste minuto — puxe a resenha no Discord"* + `DiscordCTA`).
  4. **Dobra 4 — As 6 Frentes de Atuação (`data-surface="paper"`)**: catálogo numerado (`F1` a `F6`) combinando `<Figurinha interactive3d />` + resumo editorial + link direto para cada frente (`/debates`, `/esports`, `/calls`, Discord).
- **Skills obrigatórias**: `caveman`, `ponytail`, `editorial-design`, `visual-composition`, `typography`, `accessibility-engineering`.
- **MCPs e ferramentas**: `pnpm.cmd`, subagente `browser`.
- **Critérios objetivos de aprovação**: paridade 100% de textos/dados com `omnis.gg/comunidade`; toggle de estado vazio funcional; links para `/u/:handle` navegando; contraste AA/AAA em todas as 4 dobras; zero overflow `320px–1440px`.
- **Testes**: `pnpm.cmd lint`, `pnpm.cmd build` e verificação via `browser` em `1440`, `768`, `390`, `320`.

---

### `T-107` — Hub `/esports` & Clube de Xadrez `/esports/xadrez`: 3 Abas `Flip` + Tabuleiro Tático Interativo "Mate da Madrugada"
- **Modelo recomendado**: **Neon**
- **Dependências**: `T-104`, `T-105`.
- **Objetivo**: separar as rotas de Esports (`D-010`) e entregar o Hub `/esports` e o Clube de Xadrez `/esports/xadrez` com 100% das funções de `omnis.gg` (banner visitante, 4 modalidades, abas `Torneios`, `Rankings` com 4 ritmos Chess.com e `Histórico` com filtros/ordenação/resumo) **mais** um widget tático interativo de Xadrez que encanta imediatamente qualquer visitante.
- **Arquivos envolvidos**:
  - `src/routes.tsx`
  - `src/pages/Esports.tsx`
  - `src/pages/esports.css` *(criar)*
  - `src/pages/EsportsXadrez.tsx` *(criar)*
  - `src/pages/xadrez.css` *(criar)*
- **Componentes**: `EsportsHub`, `EsportsXadrez`, `ChessPuzzleWidget`, `RankingsTable`, `HistoryTable`, `PlayerPassportSidebar`.
- **Layout e comportamento**:
  1. **`src/routes.tsx`**: separar rotas filhas:
     - `{ path: 'esports', lazy: () => import('./pages/Esports') }`
     - `{ path: 'esports/xadrez', lazy: () => import('./pages/EsportsXadrez') }`
     - `{ path: 'esports/valorant', lazy: () => import('./pages/EsportsValorant') }` *(criar stub mínimo de 5 linhas em `EsportsValorant.tsx` caso `T-108` rode logo em seguida, para o build de `T-107` passar 100% independente!)*.
     - `{ path: 'esports/:unknown', loader: () => redirect('/esports') }`.
  2. **`/esports` Hub (`Esports.tsx`)**:
     - `<AlbumFolio page="E0" title="Caderno de Competições" meta="4 modalidades" />`.
     - Faixa visitante impressa (`"Modo visualização · Entre na conta OMNIS para se inscrever em torneios e seletivas"` + botão `Entrar` abrindo `AuthDialog` com contexto).
     - Spread de 4 placas grandes `3:4` com `CollectorCard3D`: `Xadrez` (`AO VIVO` → `/esports/xadrez`), `Valorant` (`INSCRIÇÕES ABERTAS`, poster nítido → `/esports/valorant`), `Counter-Strike` e `Brawl Stars` (Slots rebaixados `EM MANUTENÇÃO` com aviso no Discord).
  3. **`/esports/xadrez` (`EsportsXadrez.tsx`)**:
     - Cabeçalho com `chess-rankings-banner.jpg` emoldurado + H1 `Clube de <em>Xadrez</em>` + `role="tablist"` acessível (`Torneios`, `Rankings`, `Histórico`) usando `onTabListKeyDown` (`src/lib/tabs.ts`).
     - **Aba 1 — `Torneios`**:
       - Layout `8 cols + 4 cols`: à esquerda, o status oficial `"Nenhum torneio oficial ativo neste momento"` acompanhado do **Widget Premium `<ChessPuzzleWidget />` ("Desafio da Madrugada · Mate em 1")**: tabuleiro SVG `8×8` em papel/noite com coordenadas `a–h`/`1–8` e peças vetoriais limpas onde o visitante clica na Dama branca e a move para a casa de xeque-mate! Ao acertar, toca `sound.playStamp()`, chama `unlockStamp('chess')` e revela cromo holográfico `"XEQUE-MATE · Gambito da Ágora"` + CTA para jogar no Discord!
       - À direita (4 cols): card **`Perfil do jogador`** (`Visitante · Modo visualização`, ratings `Rápido —`, `Blitz —`, `Bullet —` via Chess.com, botão `"Entrar na conta OMNIS"` → abre `AuthDialog`) + card **`Próximos eventos`** (`Suíços de madrugada anunciados no Discord`).
     - **Aba 2 — `Rankings`**:
       - Filtros de ritmo (`Rápido`, `Blitz`, `Bullet`, `Clássico`) com transição suave `Flip` nas linhas + `<table className="chess-tbl">` semântica (`Posição | Enxadrista | Rating Chess.com | Partidas | Variação`) com barra proporcional de rating, `tabular-nums` e `<DemoBadge provenance={{ source: 'mock' }} />`.
     - **Aba 3 — `Histórico`**:
       - Filtros de status (`Todos`, `Em andamento`, `Concluídos`, `Cancelados`) + seletor de ordem (`Mais recentes` / `Mais antigos`) + tabela (`Torneio | Ritmo | Status | Posição | Pontos | Data`) + estado vazio específico quando filtrado em `Em andamento` (`"Nenhum torneio em andamento para este filtro"`) + sidebar **`Resumo de torneios`** (`Torneios jogados: 0`, `Vitórias: 0`, `Top 3: 0`, `Pontuação total: —`).
- **Skills obrigatórias**: `caveman`, `ponytail`, `impeccable`, `visual-composition`, `accessibility-engineering`, `typography`, `gsap-plugins`.
- **MCPs e ferramentas**: `pnpm.cmd`, subagente `browser`.
- **Critérios objetivos de aprovação**: 3 abas operáveis por setas de teclado; puzzle de xadrez solucionável por clique e teclado; filtros de ritmo e histórico funcionais; zero overflow em `320px` (tabelas dentro de container `.tbl-scroll` com indicador de borda suave em mobile).
- **Testes**: `pnpm.cmd lint`, `pnpm.cmd build` e teste interativo das 3 abas + puzzle via subagente `browser`.

---

### `T-108` — Showpiece `/esports/valorant`: Dossiê Tático Edição Ouro, Radar 5v5 Interativo & 6 Vagas de Tryout
- **Modelo recomendado**: **Neon**
- **Dependências**: `T-107` (rotas separadas), `T-105` (`AuthDialog` contextual).
- **Objetivo**: entregar uma página `/esports/valorant` **absolutamente cinematográfica e de altíssimo ticket**, honrando a estética dourada/preta da página original (`omnis.gg/esports/valorant`) dentro do mundo de colecionador da OMNIS ("Dossiê Tático · Edição Ouro Numerada").
- **Arquivos envolvidos**:
  - `src/pages/EsportsValorant.tsx`
  - `src/pages/valorant.css` *(criar)*
- **Componentes**: `EsportsValorant`, `TacticalRadar5v5`, `RoleTryoutCard`, `TryoutSimulatorDrawer`.
- **Referências visuais**: screenshot auditado de `https://omnis.gg/esports/valorant` (`Line-up em formação`, `5v5`, `Tier 3`, `6 Vagas abertas`, `01 Duelista`…`06 Reserva`, tema dourado/obsidiana + vídeo de fundo).
- **Medidas, cores e tipografia (Escopadas em `.val-page`)**:
  - `--plate-gold: #d8b25c`, `--plate-gold-bright: #f3d98b`, `--plate-gold-deep: #8c6a24`, `--grad-gold-foil: linear-gradient(135deg, #8c6a24 0%, #d8b25c 28%, #fff1bf 50%, #c89d42 74%, #7a5a1a 100%)` sobre `--color-ink` (`#120d1a`). Contraste de `#f3d98b` e `#d8b25c` sobre `#120d1a` `≥ 9,4:1` (AAA)!
- **Layout, Mídia Segura e Interações Absurdas**:
  1. **Hero Cinematográfico com Vídeo Seguro (`D-010`)**:
     - `<AlbumFolio page="E2" title="Esports · Valorant" meta="Edição Ouro · Tier 3" />`.
     - Banner superior `Modo visualização` com ícone cadeado SVG vetorial (zero emoji `🔒`!) e botão `Entrar` (`AuthDialog`).
     - Vídeo `valorant_background_omnis.mp4` com `poster="/assets/original/videos/valorant_background_poster.jpg"`, `preload="metadata"`, máscara vinheta radial escura garantindo legibilidade `15:1` no texto, pausado automaticamente fora do viewport ou sob `prefers-reduced-motion` / `saveData`.
     - H1 monumental `LINE-UP EM <em>FORMAÇÃO</em>` (`FORMAÇÃO` em foil dourado metálico) + parágrafo oficial + barra técnica de 3 especificações em `<Roll />` / `.num`: `5V5 Modalidade` · `TIER 3 Circuitos abertos` · `06 Vagas abertas`.
  2. **Mapa / Radar Tático SVG Interativo (`<TacticalRadar5v5 />`) + Grade de 6 Cromos Dourados (`01 Duelista` … `06 Reserva`)**:
     - Acima/ao lado da grade em desktop (`12 cols`: `4 cols` Radar Tático sticky + `8 cols` Grade de 6 Vagas), um **Radar Tático Vetorial minimalista** mostra os 6 pontos posicionais de ataque/defesa (`Entry`, `Info`, `Smokes`, `Anchor`, `Flex`, `6th Man`) com linhas de mira e varredura sutil.
     - Passar o mouse ou selecionar qualquer um dos **6 Cromos Dourados** (`CollectorCard3D` com filete `--grad-gold-foil` e insígnia geométrica SVG exclusiva para cada função) ilumina o nó correspondente no Radar Tático, toca `sound.playTick()`, chama `unlockStamp('valorant')` e expande via `gsap/Flip` os requisitos táticos da vaga (`Função`, `Perfil buscado`, `Rotina de treinos`).
     - Clicar em **"Candidatar-se à vaga #0X"** abre uma **Ficha Tática de Pré-Inscrição (`TryoutSimulatorDrawer`)** mostrando o resumo da vaga selecionada, checklist interativo de disponibilidade e botão primário `"Entrar com conta OMNIS / Discord para enviar tryout"` (acionando `AuthDialog` com a vaga pré-preenchida + link direto ao Discord).
- **Skills obrigatórias**: `caveman`, `ponytail`, `impeccable`, `brand-design`, `visual-composition`, `animation-performance`, `gsap-plugins`, `accessibility-engineering`.
- **MCPs e ferramentas**: `pnpm.cmd`, subagente `browser`.
- **Critérios objetivos de aprovação**: zero emoji `🔒` (usar SVG); vídeo nunca toca sob `prefers-reduced-motion`; 6 vagas presentes e interativas sincronizadas com o radar SVG; visual ouro/obsidiana fiel ao original mas com acabamento de estúdio internacional.
- **Testes**: `pnpm.cmd lint`, `pnpm.cmd build` e inspeção via `browser` em `1440`, `1024`, `768`, `390` e `320`.

---

### `T-109` — Página `/curtos` & `/curtos/:id`: Visor Óptico Lenticular `9:16`, Explosão Física de Curtida & Gaveta de Reações OMNIS
- **Modelo recomendado**: **Neon**
- **Dependências**: `T-102`, `T-104`, `T-105`.
- **Objetivo**: construir `/curtos` e `/curtos/:id` como um **visor óptico de cortes verticais** inspirado em hardware Dieter Rams / Teenage Engineering pousado sobre a mesa do álbum, com gestos físicos 1:1, curtida com carimbo explosivo `Φ`, comentários funcionais em memória e seletor de figurinhas de reação (equivalente in-brand aos GIFs Klipy do original).
- **Arquivos envolvidos**:
  - `src/pages/Curtos.tsx`
  - `src/pages/curtos.css` *(criar)*
- **Componentes**: `Curtos`, `LenticularStage`, `CommentsDrawer`, `StickerReactionPicker`, `ShareReelDialog`.
- **Layout e comportamento**:
  1. Navegar para `/curtos` sem `:id` redireciona (`<Navigate to="/curtos/c-01" replace />`) mantendo histórico limpo.
  2. **Desktop (`≥ 960px`)**: layout 3 zonas dentro da tela (`calc(100svh - 104px)`):
     - Esquerda: tira de filme vertical numerada (`01` a `05`) permitindo pular direto para qualquer curto + atalhos de teclado (`↑` `↓` navegar · `L` curtir · `C` comentar · `M` som).
     - Centro: moldura `9:16` de precisão com barra de progresso superior scrubbing, vídeo (`omni.mp4`) ou composição tipográfica cinética do corte de debate, arroba `@handle · há X d · expira em Y dias`, legenda expansível (`… mais`) e `<DemoBadge provenance={{ source: 'mock' }} />`.
     - Direita: coluna tátil de ações (`Curtir` com `<Roll />`, `Comentários` com contador vivo, `Enviar/Compartilhar`, `Anterior ↑`, `Próximo ↓` e `Mudo`).
  3. **Mobile (`< 960px`)**: visor `9:16` ocupa a área útil vertical com controles sobrepostos em gradiente seguro (`≥ 44×44px` cada alvo) e transição por swipe vertical (`Observer.create({ type: 'touch,wheel', tolerance: 28, onUp, onDown })`).
  4. **Microinterações Premium**:
     - **Double-click / clique em Curtir**: instancia um carimbo holográfico `Φ` na coordenada do clique que escala (`0.7 → 1.15 → 1.0`) e sobe desaparecendo em `520ms var(--ease-out)`, incrementando o contador `<Roll />` e tocando `sound.playStamp()`.
     - **Gaveta de Comentários + Seletor de Mini-Figurinhas**: abre lateralmente/inferiormente com `@starting-style`; visitante pode digitar comentário demo **ou** clicar em um dos 5 cromos de reação OMNIS (`NÃO LARPA`, `CHANGE MY MIND`, `GG`, `APORIA`, `XEQUE`) que é colado imediatamente na lista local da sessão!
     - **Enviar / Compartilhar**: copia link profundo (`/curtos/c-02`) para `navigator.clipboard` com confirmação visual instantânea no botão (`"Link copiado ✓"`) + link para comentar no Discord.
- **Skills obrigatórias**: `caveman`, `ponytail`, `gestures` (`C:\Users\fferc\.claude\skills\gestures\SKILL.md`), `apple-design`, `emil-design-eng`, `animation-performance`, `accessibility-engineering`.
- **MCPs e ferramentas**: `pnpm.cmd`, subagente `browser`.
- **Critérios objetivos de aprovação**: sincronização bidirecional com URL `/curtos/:id`; setas `↑`/`↓` funcionam quando o foco não está num `<input>`; adicionar comentário/sticker atualiza contador imediatamente; zero overflow em `320px`.
- **Testes**: `pnpm.cmd lint`, `pnpm.cmd build` e fluxo completo (navegar, curtir, comentar com sticker, copiar link) no `browser`.

---

### `T-110` — Página `/calls` & `/calls/:room`: Console de Transmissão da Ágora, Equalizador GPU & Simulador "Palco Ao Vivo"
- **Modelo recomendado**: **Hydrogen**
- **Dependências**: `T-102`, `T-105`.
- **Objetivo**: reconstruir `/calls` e `/calls/:room` com paridade integral com `omnis.gg/calls` (`Debate Stage`, `Ao vivo`, nota de privacidade WebRTC/LiveKit, 4 chamadas da comunidade e redirecionamento condicional de `/calls/debate-stage`), adicionando um **Simulador Executivo "Ouvir Palco em Ação"** para impressionar os avaliadores mesmo fora do horário de domingo 20h!
- **Arquivos envolvidos**:
  - `src/pages/Calls.tsx`
  - `src/pages/calls.css` *(criar)*
- **Componentes**: `Calls`, `StageConsoleCard`, `SpectrumEqualizer`, `CommunityBoothCard`.
- **Layout e comportamento**:
  1. `<AlbumFolio page="V1" title="Voz & Transmissão" meta="WebRTC · Discord Stage" />`.
  2. Hero `Calls <em>&amp; palco.</em>` + explicação clara da arquitetura P2P / servidor de mídia (>10 pessoas, nada gravado) + link externo oficial `Como funcionam` (`https://omnis.gg/privacy-policy#calls`).
  3. **Toggle Executivo de Demonstração (`Simular Palco Ao Vivo`)**: barra discreta rotulada com `<DemoBadge provenance={{ source: 'mock' }} />` permitindo alternar entre **`Estado Real do Relógio BRT`** (via `getStageStatus(now)`) e **`Simulação: Debate Ao Vivo Agora`**.
  4. **2 Consoles Principais (`Debate Stage` e `Ao vivo`)**:
     - Exibem indicador de estado (`FECHADO`, `ABRE HOJE ÀS 20:00` ou `AO VIVO`), contador de ouvintes, tema do debate e **Equalizador de 24 barras GPU (`transform: scaleY()`)** — em repouso (`0.12`) quando fechado, e pulsando organicamente com fases senoidais distintas quando `live` ou simulado (estático em `prefers-reduced-motion`).
     - Se o usuário navegar para `/calls/debate-stage` quando o palco estiver `closed` (e sem simulação ativa), redirecionar suavemente para `/calls` exibindo banner informativo `"O Debate Stage está fechado neste horário — próximo palco agendado para..."` (paridade exata com `omnis.gg`!). Quando `live`/simulado, `/calls/debate-stage` exibe a visão expandida da mesa com os 2 púlpitos (`Tese × Antítese`) e botão para entrar no canal real do Discord!
  5. **4 Cabines da Comunidade (`Chamada 1` a `Chamada 4`)**: grade 2×2 em `paper` com estado (`Vazia — comece a conversa` ou chips mock), ícone SVG de cadeado e botão `"Só para logados"` abrindo `AuthDialog` com `reason="Entrar nas chamadas de voz da comunidade"`.
- **Skills obrigatórias**: `caveman`, `ponytail`, `impeccable`, `frontend-ui-engineering`, `accessibility-engineering`, `animate`.
- **MCPs e ferramentas**: `pnpm.cmd`, subagente `browser`.
- **Critérios objetivos de aprovação**: equalizador anima exclusivamente `transform: scaleY` (compositor); rota `/calls/debate-stage` testada tanto fechada (redirect) quanto em simulação ao vivo; zero emojis `🔒`.
- **Testes**: `pnpm.cmd lint`, `pnpm.cmd build` e inspeção via subagente `browser`.

---

### `T-111` — Página `/u/:handle`: Ficha Pública de Colecionador 3D & 4 Abas de Conteúdo
- **Modelo recomendado**: **Hydrogen**
- **Dependências**: `T-102`, `T-105`.
- **Objetivo**: implementar `/u/:handle` com paridade completa com os perfis públicos da OMNIS (banner, avatar, presença, botão de mensagem, abas `Tudo`, `Textos`, `Fotos`, `Vídeos`), desenhada como uma **Ficha Oficial de Colecionador** no almanaque.
- **Arquivos envolvidos**:
  - `src/pages/Perfil.tsx`
  - `src/pages/perfil.css` *(criar)*
- **Componentes**: `Perfil`, `CollectorHeader`, `ProfileFeedTabs`.
- **Layout e comportamento**:
  1. Ler `:handle` via `useParams()` e buscar em `getProfileByHandle(handle)` (`T-102`). Mesmo um handle arbitrário (`/u/visitante`) renderiza ficha coerente rotulada como demonstração.
  2. **Cabeçalho da Ficha**: faixa litográfica superior (`violet`/`cyan` conforme frente favorita do perfil), `<Figurinha size="l" interactive3d />` sobreposta à esquerda como retrato tipográfico/emblema do membro, H1 com nome + `@handle`, indicador semântico de status (`Em chamada`, `Online`, `Ausente`), bio curta, selo `<DemoBadge provenance={{ source: 'mock' }} />`, contador de cromos colados e botão `"Enviar mensagem"` (abre `AuthDialog` com `reason={\`Enviar mensagem direta para @\${profile.handle}\`}`).
  3. **4 Abas Acessíveis (`role="tablist"` com `onTabListKeyDown`)**: `Tudo`, `Textos`, `Fotos`, `Vídeos`.
     - Renderiza notas dialéticas curtas, registros de debates assistidos e estados vazios com voz da marca quando uma aba específica (`Vídeos` ou `Fotos`) não tiver itens para aquele perfil.
     - Rodapé da ficha exibe outros perfis demo clicáveis (`@socratico`, `@aporia`, `@dialetica`) para facilitar a navegação durante a apresentação.
- **Skills obrigatórias**: `caveman`, `ponytail`, `visual-composition`, `accessibility-engineering`, `typography`, `frontend-ui-engineering`.
- **MCPs e ferramentas**: `pnpm.cmd`, subagente `browser`.
- **Critérios objetivos de aprovação**: navegação entre `@socratico`, `@aporia` e handle desconhecido sem erro; 4 abas com teclado `ArrowLeft`/`ArrowRight`; zero imagens UGC externas.
- **Testes**: `pnpm.cmd lint`, `pnpm.cmd build` e verificação via `browser` em `1440`, `768`, `390`, `320`.

---

### `T-112` — Polimento Global de Coreografia, View Transitions Direcionais & Auditoria Estrita `review-animations`
- **Modelo recomendado**: **Neon**
- **Dependências**: `T-104` a `T-111` (todas as rotas implementadas).
- **Objetivo**: passar o pente-fino cinematográfico em todas as 9 rotas para garantir coesão rítmica, 60/120fps cravados em dispositivos móveis e conformidade 100% com os 10 padrões inegociáveis de `review-animations`.
- **Arquivos envolvidos**:
  - `src/styles/index.css`
  - `src/lib/motion.ts`
  - Ajustes finos pontuais de CSS/motion nas páginas das Ondas 2–3 e remoção de `src/components/pending/` caso não tenha mais nenhum importador!
- **Instruções técnicas**:
  1. Auditar todo o repositório via grep procurando gatilhos proibidos: `transition: all`, `ease-in` puro em UI, `scale(0)`, animações em `width`/`height`/`margin`/`padding`/`top`/`left`, `:hover` com `transform` fora de `@media (hover: hover) and (pointer: fine)`.
  2. Aprimorar View Transitions em `index.css`: dar `view-transition-name: hdr` ao Header fixo para que ele **não pisque nem deslize** junto com o conteúdo durante a virada de página do álbum; apenas `<main>` executa a virada editorial (`vt-out` / `vt-in`)!
  3. Confirmar que `ScrollTrigger.refresh()` roda após carregamento de fontes (`document.fonts.ready.then(() => ScrollTrigger.refresh())` em `motion.ts`) para evitar qualquer desalinhamento de trigger.
  4. Remover código morto (`Pending.tsx` se 0 referências) seguindo `ponytail`.
- **Skills obrigatórias**: `caveman`, `ponytail`, `review-animations` (`C:\Users\fferc\.claude\skills\review-animations\SKILL.md` + `STANDARDS.md`), `choreograph`, `animation-performance`, `remove-animations`.
- **MCPs e ferramentas**: `pnpm.cmd`, subagente `browser`.
- **Critérios objetivos de aprovação**: zero violações da tabela *Never Ship* de `review-animations`; `prefers-reduced-motion: reduce` testado em todas as 9 rotas com zero elementos invisíveis ou animações residuais.
- **Testes**: `pnpm.cmd lint`, `pnpm.cmd build` e passe completo no `browser`.

---

### `T-113` — Stress Test `Break-UI`, Auditoria Automatizada (`axe` + `Lighthouse`) & Entregáveis `INTEGRATION.md` + `compare/`
- **Modelo recomendado**: **Hydrogen**
- **Dependências**: `T-112`.
- **Objetivo**: provar matematicamente a robustez do sistema sob dados extremos (`?data=worst|empty|one`), atingir nota máxima nos auditores automatizados e redigir os dois documentos finais de entrega executiva (`docs/INTEGRATION.md` e `docs/compare/BEFORE-AFTER.md`).
- **Arquivos envolvidos**:
  - `src/components/dev/DevDataSwitcher.tsx` *(criar — renderizado apenas quando `import.meta.env.DEV`)*
  - `src/main.tsx` *(montagem condicional de `DevDataSwitcher` via `import.meta.env.DEV`)*
  - Correções cirúrgicas de `min-width: 0`, `flex-shrink: 0` ou `line-clamp` caso `?data=worst` revele qualquer quebra
  - `docs/INTEGRATION.md` *(criar)*
  - `docs/compare/BEFORE-AFTER.md` *(criar)*
  - `docs/VALIDATION.md` *(atualizar com os scores reais medidos)*
- **Instruções técnicas**:
  1. Montar `<DevDataSwitcher />` (pílula discreta no canto inferior central apenas em dev) alternando `?data=default | worst | empty | one` e testar todas as rotas em `320px`, `390px` e `1440px` + zoom `200%`.
  2. Rodar `pnpm.cmd build` + `pnpm.cmd preview --port 4173` e executar `axe.cmd` em todas as 9 rotas e `lighthouse.cmd` em `/`, `/debates`, `/esports/valorant` e `/curtos/c-01`.
  3. Escrever `docs/INTEGRATION.md`: guia direto para os engenheiros da OMNIS conectarem `src/data/index.ts` ao Supabase (`debates`, `profiles`, `calls_list_rooms` RPC, Realtime presence), LiveKit (`calls`) e Chess.com API, mapeando função por função.
  4. Escrever `docs/compare/BEFORE-AFTER.md`: quadro comparativo executivo para apresentação comercial (Performance: logo `1.320 kB → 3 kB`, eliminação dos `5.500px` vazios, acessibilidade `90 → 100`, conversão Discord na 1ª dobra, direção autoral *Almanaque Colecionável* + camada *High-Ticket*).
- **Skills obrigatórias**: `caveman`, `ponytail`, `break-ui`, `accessibility-engineering`, `web-design-guidelines`, `frontend-app-builder`.
- **MCPs e ferramentas**: `pnpm.cmd`, `axe.cmd`, `lighthouse.cmd`, subagente `browser`.
- **Critérios objetivos de aprovação**: `axe` = `0` violações em todas as rotas; Lighthouse Accessibility = `100`, Best Practices = `100`, Performance `≥ 92` mobile / `≥ 98` desktop, SEO `≥ 90`.
- **Testes**: execução real dos comandos CLI documentados em `docs/VALIDATION.md` §2.3–2.5.

---

### `T-114` — Build de Produção, Blindagem `_headers` CSP & Deploy Oficial da Demo no Cloudflare Pages
- **Modelo recomendado**: **Hydrogen**
- **Dependências**: `T-113` e PRs integrados em `main`.
- **Objetivo**: publicar a demonstração final em `https://omnis-redesign.pages.dev` com cabeçalhos de segurança impecáveis e verificar todas as rotas em produção.
- **Arquivos envolvidos**:
  - `public/_headers`
  - `docs/HANDOFF.md`
  - `docs/CHANGELOG.md`
- **Instruções técnicas**:
  1. Verificar `public/_headers`: adicionar `Content-Security-Policy: default-src 'self'; img-src 'self' data: blob:; media-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; frame-ancestors 'none'` (testando antes em local/preview para confirmar que WebGL2, fontes self-hosted e SVGs inline data-URI funcionam sem bloqueio de CSP!).
  2. Confirmar que `dist/robots.txt`, `dist/_redirects` e `dist/_headers` existem após `pnpm.cmd build` e que `DevDataSwitcher` **não** aparece no bundle de produção.
  3. Verificar autenticação Cloudflare via `pnpm.cmd dlx wrangler whoami`:
     - Se autenticado: rodar `pnpm.cmd run deploy` (`wrangler pages deploy dist --project-name omnis-redesign`).
     - Se não autenticado: instruir o usuário em 1 linha a rodar `pnpm.cmd dlx wrangler login` e concluir o deploy em seguida.
  4. Executar smoke test na URL pública `*.pages.dev` (incluindo reload direto `F5` em rotas internas `/esports/valorant`, `/debates?d=aborto`, `/curtos/c-01` e `/robots.txt`).
- **Skills obrigatórias**: `caveman`, `ponytail`, `verification-before-completion` (`C:\Users\fferc\.claude\skills\verification-before-completion\SKILL.md`).
- **MCPs e ferramentas**: `pnpm.cmd`, `wrangler` (via `pnpm.cmd dlx`), subagente `browser`, `gh`.
- **Critérios objetivos de aprovação**: URL `*.pages.dev` online, HTTP `200` em deep links, console `0` erros de CSP/JS, domínio oficial `omnis.gg` intocado.
- **Testes**: smoke test ao vivo via subagente `browser` na URL publicada.
