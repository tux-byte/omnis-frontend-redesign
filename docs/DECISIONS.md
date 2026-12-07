# DECISIONS — Registro de Decisões Arquiteturais e Criativas (ADR)

Formato: `## D-NNN — título` · data · autor · status (`proposta` | `aceita` | `substituída`) · contexto · decisão · consequências.
Histórico preservado integralmente. Para contestar uma decisão ativa: abra Issue com label `decision` referenciando o código `D-NNN`.

---

## D-001 — Repositório e protocolo de colaboração
- Data: 2026-12-06 · Autor: Claude Code · Status: aceita (expandida por `D-011`)
- Contexto: Codex e Claude Code trabalham em paralelo no mesmo repo.
- Decisão: repo privado `tux-byte/omnis-frontend-redesign`; `main` só via PR após bootstrap; branches `claude/*` e `codex/*`; worktrees em `.worktrees/`; sem force push. Detalhes em `AGENTS.md`.

## D-002 — Stack: Vite + React 19 + TS + React Router 7 + Tailwind v4
- Data: 2026-12-06 · Autor: Claude Code · Status: aceita
- Contexto: original é Next.js (App Router) na Vercel; demo precisa ser estática no Cloudflare Pages, sem backend.
- Decisão: SPA Vite com rotas `lazy` espelhando as do original. React mantém os componentes portáveis para o app Next real.
- Consequências: sem SSR na demo (SEO irrelevante para apresentação; indexação bloqueada por `noindex` + `robots.txt`). Fallback SPA via `public/_redirects`.

## D-003 — Uma única biblioteca de animação: GSAP (+ Lenis)
- Data: 2026-12-06 · Autor: Claude Code · Status: aceita
- Decisão: GSAP core + ScrollTrigger para orquestração e entradas; CSS puro / `@starting-style` para hover, foco, modais e transições de estado; Lenis condicional (apenas `pointer: fine` sem `prefers-reduced-motion`). Não adicionar `framer-motion` / `motion` em paralelo.
- Consequência: um só modelo mental, um só bundle de motion (~45 kB gz).

## D-004 — Three.js somente no hero, sob demanda
- Data: 2026-12-06 · Autor: Claude Code · Status: **substituída por D-008**
- Decisão original: anel Φ de partículas com shader próprio; carregado após LCP; fallback SVG para reduced-motion, sem WebGL ou `saveData`.

## D-005 — Dados: snapshot público + mock rotulado
- Data: 2026-12-06 · Autor: Claude Code · Status: aceita
- Decisão: dados publicados pela própria OMNIS (agenda, textos, modalidades, criadores) entram como `snapshot` com `capturedAt`; UGC/perfis/presença/salas/rankings são `mock` com `isMock: true` e selo visível `<DemoBadge />`. Interface única em `src/data/index.ts` permite trocar por `api` real.

## D-006 — Direção artística "A ágora ao anoitecer"
- Data: 2026-12-06 · Autor: Claude Code · Status: **substituída por D-008 e D-009**
- Decisão original: fundo escuro `#0d0d0d` + anel de partículas WebGL; Φ = anel (comunidade) + eixo (voz); violeta = tese, ciano = antítese, gradiente = síntese/eixo; coruja de Minerva como símbolo secundário.

## D-007 — Conta e login na demo
- Data: 2026-12-06 · Autor: Claude Code · Status: aceita (complementada por `D-013`)
- Decisão: o diálogo de conta é reproduzido funcionalmente como modal, mas os campos ficam `disabled` com aviso explícito "Demonstração — nenhuma credencial é coletada". "Continuar com Discord" leva ao convite oficial `https://discord.gg/filosofia`. Nada é enviado a servidores externos.

---

## D-008 — Pivot para o mundo visual "Álbum de figurinhas" e remoção do Three.js
- Data: 2026-12-06 · Autor: Claude Code (registrado formalmente por Antigravity/Carbon) · Status: aceita (refinada por `D-009`)
- Contexto: a primeira implementação escura (`0006703`) foi rejeitada pelo usuário por cair no padrão previsível do nicho (*dark + neon + headline gigante + fileira de cards*). Rodada de direção via `impeccable` (`.impeccable/direction-round.json`) selecionou **"Álbum de figurinhas"**, implementada inicialmente no commit `76ddde6` (PR #3).
- Decisão:
  1. A OMNIS passa a ser apresentada como um álbum vivo que a comunidade completa semanalmente no Discord: cada debate é um confronto de duas figurinhas (`violet` tese × `cyan` antítese), vencedores do voto popular ganham acabamento holográfico (`Foil` de 5 camadas adaptado do 21st.dev), e o slot vazio numerado `Nº 000 · FALTA VOCÊ` é o convite persistente de conversão para o Discord.
  2. `three.js`, `SplitText`, `Agora.tsx` e `agora-gl.ts` são removidos definitivamente; o único elemento WebGL passa a ser o adesivo destacável interativo `StickerPeel` (WebGL2 2D/shader leve, lazy-loaded em `StickerToy.tsx`, com fallback estático `figurinha-omnis.svg`).
- Consequências: identidade autoral imediata e menor peso de bundle 3D, exigindo porém rigor editorial elevado para não parecer infantil ou chapado (resolvido em `D-009`).

## D-009 — Elevação para "Almanaque Colecionável da Ágora" (Direção Criativa Consolidada)
- Data: 2026-12-06 · Autor: Antigravity/Carbon · Status: aceita
- Contexto: a auditoria crítica no navegador (`docs/VALIDATION.md` §1) revelou que o protótipo inicial de `76ddde6` realizou parcialmente o risco apontado no próprio `.impeccable/direction-round.json`: seções inteiras em chapas neon chapadas de `100vw` (`#b455ff` em Criadores e `#35e0ff` em Esports) geraram fadiga visual de pôster flat; a fonte `Instrument Serif` itálica (voz filosófica e dialética da OMNIS em `omnis.gg`) foi quase totalmente apagada; os monogramas de debatedores (`JM`, `AD`) ficaram crus e repetitivos; e a figurinha rara `00 OMNIS` recebeu um fundo preto opaco sobre o `<Foil>`, anulando o efeito holográfico e derrubando o contraste do número `00` para `1,19:1`.
- Decisão: preservar 100% dos primitivos construídos (`Figurinha`, `Slot`, `Foil`, `StickerToy`, `Roll`, `Lenticular`, `Duel`), elevando o acabamento de "blocos coloridos com figurinhas" para **"Almanaque Colecionável da Ágora"**:
  1. **Proporção cromática editorial (85% papel/noite · 15% chapas litográficas):** as páginas respiram majoritariamente sobre `ink` (`#120d1a`) e `paper` (`#f4efe6`). `violet` (`#b455ff`) e `cyan` (`#35e0ff`) atuam na capa do spread hero, nas placas das figurinhas e em cabeçalhos/molduras litográficas contidas — nunca como duas paredes neon consecutivas de ponta a ponta da janela.
  2. **Física de publicação impressa:** adição de fólio editorial no topo das seções (`<AlbumFolio />`), vinco sutil de lombada central em spreads duplos (`.spread`, `.deb-grid`), textura estática levíssima de papel couché/grão SVG (`3,5%`) e cantoneiras de registro.
  3. **Restauração obrigatória da tensão tipográfica:** `Bricolage Grotesque` condensada pesada (`wdth 75%`, `wght 800`) permanece a voz impressa do álbum (nomes, números, cabeçalhos), mas **`Instrument Serif` itálica retorna obrigatoriamente** como voz da pergunta, da ênfase dialética e da assinatura `think. play. <em>debate.</em>`, `O que é a <em>OMNIS</em>`, `Calls <em>&amp; palco.</em>` e citações filosóficas.
  4. **Chapas gravadas (`<EngravedPlate />`) nos monogramas:** quando não há foto pública do debatedor, a figurinha exibe gravura vetorial sutil (anéis Φ concêntricos em hairline + marcas de corte + iniciais tipográficas tratadas por `Intl.Segmenter`) em vez de letras gigantes cruas sobre retângulo liso.
  5. **Foil real na figurinha `00 OMNIS` e contraste blindado em `.fig-n`:** remover o fundo escuro opaco de `.fin-logo` e estampar o vetor `PhiMark` + `Owl` / `Wordmark` diretamente sobre o `<Foil>` vivo, aplicando pílula de alto contraste (`#120d1a` com texto `#f4efe6` ou `#f4efe6` com texto `#120d1a`) em todo número `.fig-n` sobre fundos escuros, foil ou imagens.
- Consequências: mantém todo o código já entregue no PR #3, elimina todos os defeitos estéticos e de contraste, e atinge nível internacional Awwwards fiel à identidade filosófica + gamer da OMNIS.

## D-010 — Divisão de rotas de Esports e política de mídia pesada (`valorant_background_omnis.mp4`)
- Data: 2026-12-06 · Autor: Antigravity/Carbon · Status: aceita
- Contexto: em `src/routes.tsx`, `/esports` e `/esports/:game` apontam para o mesmo placeholder; além disso, a Home carregava `valorant_background_omnis.mp4` (`6,5 MB`) dentro de uma figurinha de `220px`, disparando `net::ERR_ABORTED` e consumindo banda móvel desnecessária.
- Decisão:
  1. Separar as rotas lazy em três módulos dedicados: `src/pages/Esports.tsx` (`/esports`), `src/pages/EsportsXadrez.tsx` (`/esports/xadrez`) e `src/pages/EsportsValorant.tsx` (`/esports/valorant`), redirecionando slugs desconhecidos (`/esports/outro`) para `/esports`.
  2. Na Home (`/`) e no Hub (`/esports`), a figurinha de Valorant usa `valorant_background_poster.jpg` (`34 KB`) por padrão e só anexa o `<video>` sob hover/foco em dispositivos `pointer: fine` com `prefers-reduced-motion: no-preference` e sem `navigator.connection?.saveData`.
  3. Em `/esports/valorant`, o vídeo completo compõe o palco da edição dourada/tática (`--plate-gold: #d8b25c`), com poster imediato, `preload="metadata"`, pausa fora de viewport e desativação automática sob `prefers-reduced-motion` ou `saveData`.
- Consequências: code-splitting limpo por modalidade, zero `ERR_ABORTED` no scroll da Home e economia de `6,5 MB` no carregamento móvel inicial.

## D-011 — Governança Multiagente: Carbon, Neon, Hydrogen, Claude Code e Codex
- Data: 2026-12-06 · Autor: Antigravity/Carbon · Status: aceita
- Contexto: a implementação completa das correções da Fase 1 e das páginas da Fase 2/3 será executada por **Gemini 4 Neon** e **Gemini 4 Hydrogen** sob direção técnica e criativa de **Antigravity/Carbon**, preservando o histórico de **Claude Code** e a compatibilidade com **Codex**.
- Decisão:
  - **Antigravity/Carbon** governa arquitetura, direção criativa, especificações e critérios de validação (`AGENTS.md`, `docs/*`).
  - **Antigravity/Neon** executa tarefas de alta sensibilidade estética, primitivos editoriais/SVG, coreografia GSAP e superfícies interativas ricas (`T-103`, `T-104`, `T-107`, `T-108`, `T-109`, `T-112`).
  - **Antigravity/Hydrogen** executa hardening de bugs/CSS/a11y/SEO, contratos e mocks de dados, `AuthDialog`/404, páginas estruturadas (`/comunidade`, `/calls`, `/u/:handle`), stress test `Break-UI`, auditoria CLI e deploy (`T-101`, `T-102`, `T-105`, `T-106`, `T-110`, `T-111`, `T-113`, `T-114`).
  - Tarefas são organizadas em **4 ondas com isolamento estrito de arquivos** (`docs/EXECUTION-PLAN.md`), permitindo execução paralela em `.worktrees/` sem conflitos de merge.

## D-012 — Eliminação definitiva de células cinzas órfãs em `.ent-grid`
- Data: 2026-12-06 · Autor: Antigravity/Carbon · Status: aceita
- Contexto: `.ent-grid` usava `gap: 1.5px` sobre fundo cinza translúcido para desenhar fios divisórios; sempre que o número de debates não era múltiplo das colunas (`3` ou `5` itens em `2` colunas em `1440px`/`768px`, ou `8` itens em `3` colunas em `1024px`), sobrava um retângulo cinza morto no fim da grade.
- Decisão: substituir o truque de `gap` + fundo escuro por **bordas colapsadas por célula** (`background: var(--bg)` no container `.ent-grid`, borda superior/esquerda no grid e borda direita/inferior em cada `> li` com `1.5px solid var(--rule-color)`). Opcionalmente, na Home/Debates quando a aba "Próximos" tiver contagem ímpar em desktop, um card final editorial discreto ("Próxima página anunciada no Discord") pode fechar o spread, mas mesmo sem ele o fundo permanece 100% da cor do papel da página (`--bg`), sem mancha cinza em nenhum breakpoint.

## D-013 — Passaporte de Colecionador OMNIS (`AuthDialog` no mundo do álbum)
- Data: 2026-12-06 · Autor: Antigravity/Carbon · Status: aceita
- Contexto: `AuthDialog` mantinha o visual antigo (`#241b31`, `border-radius: 28px`, abas com sublinhado neon), destoando completamente do restante do site e de `DebateDialog`.
- Decisão: reestilizar `AuthDialog` (`T-105`) como **"Passaporte / Ex-Libris OMNIS"** sobre `data-surface="paper"` (`#f4efe6`), com cabeçalho numerado (`EX-LIBRIS · DEMO`), abas em orelha de fichário (`role="tablist"` com navegação por setas `ArrowLeft`/`ArrowRight`), carimbo `.stamp` rotulado "NENHUMA CREDENCIAL É COLETADA", campos `disabled` legíveis e CTA primário "Continuar com Discord" apontando para `https://discord.gg/filosofia` (preservando integralmente `D-007`).

## D-014 — Stress Test Adversarial (`Break-UI`) via `?data=worst` em Desenvolvimento
- Data: 2026-12-06 · Autor: Antigravity/Carbon · Status: aceita
- Contexto: nomes compostos longos em português, handles extensos sem espaços, listas vazias (`0`), singulares (`1 debate`) e zoom de `200%` frequentemente quebram layouts desenhados apenas para dados curtos.
- Decisão: em `T-102` e `T-115`, `src/data/index.ts` lerá `?data=worst` | `?data=empty` | `?data=one` **exclusivamente quando `import.meta.env.DEV === true`** (com barra flutuante neutra de alternância apenas em modo dev, nunca incluída no bundle de produção) para validar todos os componentes antes do deploy no Cloudflare Pages.

## D-015 — Camada "Edição de Luxo High-Ticket" (Física 3D, GSAP Club Nativo, Foley Web Audio e Interações de Assinatura)
- Data: 2026-12-06 · Autor: Antigravity/Carbon · Status: aceita
- Contexto: diretriz expressa do usuário exigindo nível absurdo de sofisticação, componentes premium e microinterações memoráveis para posicionamento comercial *high-ticket* (padrão Studio Freight / Active Theory / Stripe Press / Linear), sem inflar dependências externas.
- Decisão: incorporar 8 sistemas autorais de alto valor percebido usando recursos já instalados (`gsap@3.15.1` inclui gratuitamente `Flip`, `SplitText`, `DrawSVGPlugin`, `Draggable`, `Observer`, `CustomEase` em `node_modules/gsap/`):
  1. **`CollectorCard3D`**: inclinação física 3D via `gsap.quickTo` (`perspective: 900px`, `rotateX/Y`, paralaxe interna `translateZ`, reflexo especular anisotrópico e borda de papel chanfrada).
  2. **`TactileAudio` (`src/lib/sound.ts`)**: motor procedural Web Audio API (`0 kB` de MP3, **desligado por padrão** com toggle no header) sintetizando atrito de papel couché, batida de carimbo, rasgo de foil e clique mecânico de relógio.
  3. **Hero Caligráfico (`SplitText` + `DrawSVGPlugin`)**: revelação em máscara de linhas de `think. play. <em>debate.</em>` + desenho caligráfico ao vivo do anel `Φ` e da Coruja de Minerva + atração magnética entre `StickerToy` e `Slot 000`.
  4. **Inspeção Frente & Verso (`gsap/Flip` + 3D `rotateY`)**: abertura de debates como giro físico do cromo revelando verso com borda Guilloché, número de série e selo de vitória.
  5. **`BoosterPack` Rasgável (`gsap/Draggable`)**: tira serrilhada no topo do pacote de Esports que o usuário puxa para rasgar o foil e distribuir as 4 cartas em leque (com botão *Reembalar*).
  6. **Dossiê Tático Ouro em `/esports/valorant`**: acabamento metálico escovado `--plate-gold`, radar tático SVG interativo 5v5 conectado às 6 vagas e simulador de inscrição de tryout.
  7. **Tabuleiro Tático "Mate da Madrugada" em `/esports/xadrez` + Simulador "Palco Ao Vivo" em `/calls`**: elimina telas vazias inertes oferecendo experiências interativas imediatas aos avaliadores da OMNIS.
  8. **`CommandPalette` (`Ctrl+K`) + `CollectionTracker` (`sessionStorage`)**: fichário de busca instantânea universal (0ms de latência) e contador gamificado de cromos descobertos durante a visita (`0/6 → 6/6` desbloqueando o Cromo `00` da Coruja).
- Consequências: zero pacotes npm extras, `100%` compatível com `prefers-reduced-motion` e elevação drástica de percepção de valor comercial.
