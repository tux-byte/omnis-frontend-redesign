# DESIGN-SYSTEM — OMNIS ("Almanaque Colecionável da Ágora")

Histórico de autoria:
- **v1 ("A ágora ao anoitecer", `2026-12-06`)**: **Claude Code** — substituída no commit `76ddde6` (PR #3) após rodada de direção `.impeccable/direction-round.json`.
- **v2 ("Almanaque Colecionável da Ágora", `2026-12-06`)**: consolidada e elevada por **Antigravity/Carbon** (`D-008`, `D-009`), preservando os primitivos de álbum criados por **Claude Code** e resolvendo as falhas estéticas, tipográficas e de contraste detectadas na auditoria crítica (`docs/VALIDATION.md`).

---

## 1. Contrato de Direção Criativa (`creative-direction`)

| Campo | Decisão Travada (Zero Improvisação pelo Executor) |
|---|---|
| **Conceito** | *O Almanaque impresso vivo da Ágora:* um álbum de colecionador que a comunidade OMNIS completa toda semana no Discord — cada debate é uma página dupla de confronto dialético entre duas figurinhas (`tese × antítese`), quem vence no voto popular recebe cromo holográfico `foil`, e o slot recortado `Nº 000 · FALTA VOCÊ` permanece aberto em toda dobra principal esperando o visitante colar sua presença no Discord. |
| **Mood** | **tátil · dialético · colecionável** *(recusa tanto o clichê dark-gamer/SaaS genérico quanto o visual infantil de álbum escolar)*. |
| **Tipografia** | Duas vozes em tensão dialética obrigatória:<br>1. **`Bricolage Grotesque Variable`** — a *voz impressa da tese e da catalogação*: condensada pesada (`font-stretch: 75%`, `font-weight: 800`, `line-height: 0.90–0.92`, `letter-spacing: -0.01em`) para títulos de páginas do álbum, nomes em figurinhas, números de série e fólios; largura normal (`100%`, `800`, `-0.035em`) para declarações display; pesos `450–650` (`line-height: 1.55`, medida `62ch`) para leitura corrida e controles.<br>2. **`Instrument Serif` (`400 italic`)** — a *voz socrática da pergunta e da síntese*: obrigatória em `think. play. <em>debate.</em>`, `O que é a <em>OMNIS</em>`, `Calls <em>&amp; palco.</em>`, `Line-up em <em>formação</em>`, no sinal de duelo `×`, em citações filosóficas (*pull quotes*) e em estados contemplativos (`<em>Aporia.</em>`). **Proibido adicionar terceira família.** |
| **Cor e Superfícies** | **Regra 85 / 15 de respiração editorial:**<br>- **85% da área de leitura** repousa sobre dois papéis nobres: `ink` (`#120d1a`, capa e páginas noturnas de palco) e `paper` (`#f4efe6`, papel couché creme quente com rebaixo `#e6dccb` e fios `#d5c8b4`).<br>- **15% da área** usa chapas litográficas cromáticas: `violet` (`#b455ff`, polo da Tese / Lado A) e `cyan` (`#35e0ff`, polo da Antítese / Lado B), aplicadas na capa esquerda do hero, nas placas internas das figurinhas e em cabeçalhos/molduras contidas — **jamais em duas seções consecutivas de `100vw` chapadas**.<br>- **O gradiente oficial de 8 stops (`--grad-axis`) tem um único papel material:** ser o **filme holográfico (`Foil`)** das figurinhas raras/vencedoras, do pacote de esports e do eixo do símbolo `Φ`.<br>- Exceção temática única e escopada: `--plate-gold: #d8b25c` sobre `ink` exclusivamente em `/esports/valorant` (fidelidade à página original). |
| **Forma, Textura e Física Impressa** | - **Grade inteira de slots (`--slot`)**: figurinhas e slots seguem proporção `3:4` com borda cortada em papel (`--sticker-border`) e canto `--radius-sticker: 12px`.<br>- **Arquitetura de livro aberto**: toda seção principal exibe barra de fólio superior (`<AlbumFolio />`: fio `1px` + `PÁG. NN` + seção + metadado à direita); spreads de 2 colunas exibem vinco central sutil de lombada (`--spine-shadow`); páginas recebem grão estático SVG a `3,5%` de opacidade.<br>- **Monogramas gravados (`<EngravedPlate />`)**: quando não há retrato oficial do debatedor, a placa imprime gravura geométrica sutil (anéis `Φ` concêntricos em hairline + marcas de corte nos cantos + iniciais tratadas por `Intl.Segmenter`) — nunca letras gigantes cruas sozinhas. |
| **Caráter de Motion** | **Físico-impresso e contido**:<br>- Entradas únicas na primeira chegada ao viewport: *slap* de figurinha com leve assentamento (`back.out(1.5)`, `480ms`, uma vez só via `once: true`) e abertura do pacote holográfico de esports.<br>- Contadores numéricos em rolo mecânico (`Roll`, `tabular-nums`, `560ms var(--ease-out)`).<br>- Microinterações de UI abaixo de `250ms` (`--dur-press: 140ms`, `scale(0.97)` no `:active`; elevação de `-3px` a `-4px` nas figurinhas clicáveis apenas sob `@media (hover: hover) and (pointer: fine)`).<br>- Virada lateral de página via View Transitions API (`vt-in` / `vt-out`).<br>- **Zero** animação em ações de teclado, digitação de busca ou troca repetida de abas.<br>- Sob `prefers-reduced-motion: reduce`: zero translação, zero vídeo em loop, zero WebGL (`StickerToy` renderiza SVG estático), mantendo apenas feedback instantâneo de foco/opacidade. |
| **Fidelidade de Marca (Inegociável)** | Visíveis já na primeira tela (`1440px` e `390px` sem scroll): símbolo `Φ` (anel + eixo em gradiente) com a **coruja de Minerva**, wordmark `OMNIS®` vetorial, frase `think. play. debate.` (com `debate.` em `Instrument Serif` itálico), bordões reais da comunidade no ticker (`VEM PRA OMNIS`, `CHANGE MY MIND`, `NÃO LARPA`, `XADREZ DE MADRUGADA`), horário oficial de Brasília (`BRT`) e conversão central para `https://discord.gg/filosofia`. |

### Lista Explícita de Padrões Proibidos (*Avoid List*)

1. **Paredes neon consecutivas de `100vw`**: proibido empilhar seções inteiras com fundo chapado `#b455ff` seguido de `#35e0ff` de borda a borda.
2. **Apagamento da `Instrument Serif`**: nenhuma página pública pode ser composta 100% em sans-serif condensada; toda página tem ao menos um momento dialético/editorial em `Instrument Serif` itálico.
3. **Caixa escura opaca sobre `<Foil>`**: proibido cobrir placas `tone="foil"` com `background` sólido escuro (erro da figurinha `00 OMNIS` no protótipo).
4. **Células cinzas órfãs em grades de borda (`.ent-grid`)**: proibido usar `gap` com fundo contrastante que revele buracos cinzas quando o total de itens não fecha a última linha.
5. **Retratos ou avatares gerados por IA para pessoas reais**: debatedores sem foto publicada usam exclusivamente `<EngravedPlate />` tipográfico; membros mock usam emblemas geométricos/coruja rotulados.
6. **Cards SaaS genéricos (3 colunas com ícone em círculo + título + parágrafo cinza)**, glassmorphism, `backdrop-filter: blur()` decorativo ou blobs difusos de gradiente.
7. **Emojis como ícones de interface (`🔒`, `🔥`, `🎤`, `●`)**: usar exclusivamente ícones SVG vetoriais limpos com `strokeWidth` consistente (`1.8`–`2.2`).
8. **`transition: all`**, `ease-in` em entradas de UI, ou entrada a partir de `scale(0)`.
9. **Texto abaixo de `12px` (`0.75rem`)** ou contraste abaixo de `4.5:1` em texto corrido/rótulos informativos (`3:1` apenas para display ≥ `24px` ou bordas de UI).
10. **Vídeos pesados (`> 500 kB`) com download automático na Home ou em redes com `saveData`**.
11. **Coleta ou aparência de coleta real de senha/e-mail na demo**: inputs de `AuthDialog` são sempre `disabled` com carimbo visível de demonstração.
12. **Dados mockados sem `<DemoBadge provenance={{ source: 'mock' }} />`**.

---

## 2. Sistema de Tokens (`src/styles/tokens.css`)

`src/styles/tokens.css` é a **única fonte de verdade** de tokens no código. Componentes nunca declaram hexadecimais avulsos fora desta tabela (exceto sombras `rgb()` calibradas de superfície e `--plate-gold` escopado em `valorant.css`).

### 2.1 Paleta Base e Papéis Semânticos

| Token CSS | Valor Hex / Definição | Papel no Sistema | Contraste Medido (WCAG 2.2) |
|---|---|---|---|
| `--color-ink` | `#120d1a` | Papel noturno principal (capa interna, palco, header) | `15,95:1` com `--color-paper` (AAA) |
| `--color-ink-2` | `#1a1324` | Mesa noturna elevada (ticker, seção pacote esports, superfícies secundárias) | `13,8:1` com `--color-paper` (AAA) |
| `--color-ink-3` | `#241b31` | Placa interna escura de figurinha e hover em superfície `ink` | `11,6:1` com `--color-paper` (AAA) |
| `--color-paper` | `#f4efe6` | Papel couché creme principal (páginas internas, borda cortada da figurinha, botões claros) | `15,95:1` com `--color-ink-on` (AAA) |
| `--color-paper-2` | `#e6dccb` | Rebaixo de slot em página `paper`, hover de controles em papel | `11,9:1` com `--color-ink-on` (AAA) |
| `--color-rule-paper` *(novo em `T-103`)* | `#cfc2ad` | Fios editoriais, bordas colapsadas de `.ent-grid` e linhas de fólio sobre `paper` | `1,35:1` decorativo; controles usam `--color-ink-on` |
| `--color-mute` | `#b3a9c2` | Texto secundário sobre `ink` e `ink-2` | `8,10:1` sobre `ink` (AAA) |
| `--color-faint` | `#968ba8` *(ajustado de `#8a7f9b` em `T-103`)* | Metadados terciários sobre `ink` **e** `ink-2`/`ink-3` | `≥ 4,65:1` mesmo sobre `ink-3` (AA garantido) |
| `--color-line` | `#33284a` | Fios divisórios sobre `ink` | — |
| `--color-line-2` | `#4a3d63` | Contorno interno de slots vazios sobre `ink` | — |
| `--color-violet` / `--color-thesis` | `#b455ff` | Chapa litográfica da Tese (Lado A) | `4,95:1` com `--color-ink-on` (`#120d1a`) (AA) |
| `--color-cyan` / `--color-antithesis` | `#35e0ff` | Chapa litográfica da Antítese (Lado B) / estado AO VIVO | `11,54:1` com `--color-ink-on` (AAA) |
| `--color-ink-on` | `#120d1a` | Tinta tipográfica escura impressa sobre `paper`, `violet` e `cyan` | AAA em `paper`/`cyan`; AA em `violet` |
| `--color-ink-soft` | `#3b2f4d` | Tinta secundária sobre `paper` e `cyan` *(proibido sobre `violet` em texto `< 18px`)* | `10,20:1` sobre `paper` · `7,38:1` sobre `cyan` |
| `--grad-axis` | `linear-gradient(180deg, #da4bfc 0%, #cb7cfd 20%, #a5c3fe 40%, #85e9fd 50%, #60e3e2 80%, #00e2e9 90%, #00e0f7 100%)` | Filme holográfico `Foil` e haste vertical do `Φ` | — |
| `--grad-axis-x` | Mesmo gradiente a `90deg` | Variante horizontal para filetes de destaque do eixo | — |

### 2.2 Superfícies Impressas (`[data-surface]`)

Cada região de página declara `data-surface="ink" | "ink-2" | "paper" | "violet" | "cyan"`, que injeta automaticamente `--bg`, `--ink`, `--ink-2`, `--rule-color`, `--slot-bg`, `--slot-line`, `--slot-ink` e `--stamp`:

- **`[data-surface="ink"]`**: fundo `#120d1a`, texto `#f4efe6`, secundário `#b3a9c2`, fio `#33284a`.
- **`[data-surface="ink-2"]`** *(novo em `T-103`)*: fundo `#1a1324`, texto `#f4efe6`, secundário `#b3a9c2`, fio `#3c3056` — usado para criar alternância noturna sutil (ex.: mesa do Pacote Esports na Home) sem recorrer a paredes neon.
- **`[data-surface="paper"]`**: fundo `#f4efe6`, texto `#120d1a`, secundário `#3b2f4d`, fio `#cfc2ad`, `color-scheme: light`.
- **`[data-surface="violet"]`**: fundo `#b455ff`, texto `#120d1a`, secundário `#120d1a` (peso 550+, nunca usar `#3b2f4d` aqui para preservar contraste `4,95:1`), `color-scheme: light`.
- **`[data-surface="cyan"]`**: fundo `#35e0ff`, texto `#120d1a`, secundário `#3b2f4d`, `color-scheme: light`.

### 2.3 Escala Tipográfica e Papéis Editoriais

| Token / Classe | Definição | Família & Eixos | Uso Obrigatório |
|---|---|---|---|
| `--text-display` (`.display`) | `clamp(3rem, 1.9rem + 4.8vw, 6rem)` | Bricolage `800`, `wdth 100%`, `lh 0.90`, `ls -0.035em` (+ `<em>` em Instrument Serif `lh 0.95`) | H1 da Home (`think. play. debate.`), chamada final (`Complete o álbum.`), H1 de páginas principais |
| `.pg-h` / `.deb-h` | `clamp(2.35rem, 1.5rem + 3.8vw, 5.25rem)` | Bricolage `800`, `wdth 75%`, `lh 0.90`, `ls -0.01em`, uppercase | Títulos de seções/páginas do álbum |
| `--text-2xl` | `clamp(2rem, 1.5rem + 2.2vw, 3.25rem)` | Bricolage `800`, `lh 1.02`, `ls -0.025em` | Títulos em destaque (`DebateDialog`, métricas principais) |
| `--text-xl` | `clamp(1.5rem, 1.25rem + 1.1vw, 2.125rem)` | Bricolage `750–800` ou Instrument Serif `400 italic` | Subtítulos de seção, *pull quotes* filosóficas, relógio compacto |
| `--text-lg` | `clamp(1.1875rem, 1.08rem + 0.5vw, 1.4375rem)` | Bricolage `550–700`, `lh 1.30–1.35` | Ledes editoriais, títulos de cards de debate (`.ent-title`, `.cf-title`) |
| `--text-base` | `clamp(1rem, 0.96rem + 0.2vw, 1.125rem)` | Bricolage `450`, `lh 1.55` | Texto corrido (`max-width: 62ch`), inputs (`≥ 16px` para evitar auto-zoom no iOS Safari) |
| `--text-sm` | `clamp(0.875rem, 0.85rem + 0.12vw, 0.9375rem)` | Bricolage `600–750` | Navegação, botões `md`, células de tabela, metadados de data |
| `--text-micro` | `clamp(0.75rem, 0.72rem + 0.1vw, 0.8125rem)` *(mínimo absoluto `12px`)* | Bricolage `750–800`, `wdth 75%`, `ls +0.06em` a `+0.08em`, uppercase | Fólios (`PÁG. 02`), `.tag`, `.stamp`, cabeçalhos de tabela `<th>`, `.fig-note` |
| `.serif` / `em` | Herda tamanho + `+0.04em` óptico quando em display | `Instrument Serif`, `400 italic`, `ls 0` | Perguntas filosóficas, `debate.`, `×`, citações socráticas |
| `.num` | Herda tamanho | `font-variant-numeric: tabular-nums; font-stretch: 75%; font-weight: 700` | Todo número de cromo, relógio BRT, contagem regressiva, placar, rating de xadrez |

### 2.4 Grid, Unidades do Álbum e Elevação

| Token | Valor | Regra |
|---|---|---|
| `--slot` | `clamp(112px, 9vw + 40px, 168px)` | Unidade base das figurinhas (`s = 0.78×`, `m = 1×`, `l = 1.25×`). |
| `--sticker-border` | `clamp(5px, 0.45vw, 8px)` | Moldura de papel cortado ao redor de toda figurinha. |
| `--radius-sticker` | `12px` | Raio externo de figurinhas e slots (raio interno da placa = `calc(12px - var(--sticker-border))`). |
| `--gutter` | `clamp(16px, 2vw, 28px)` | Espaçamento entre colunas (12 cols `≥1200px`, 8 cols `768–1199px`, 4 cols `<768px`). |
| `--margin` | `clamp(16px, 4vw, 56px)` | Margem lateral idêntica à esquerda e à direita em `.wrap` (`max-width: 1560px`). |
| `--section` | `clamp(72px, 10vw, 136px)` | Ritmo vertical entre páginas do álbum. |
| `--header-h` / `--ticker-h` | `64px` / `40px` | Altura do cabeçalho e da tira de adesivos (`104px` somados). |
| `--shadow-sticker` | `0 1px 1px rgb(18 13 26 / 0.25), 0 6px 14px -4px rgb(18 13 26 / 0.45)` | Sombra física de figurinha colada no papel. |
| `--shadow-lift` | `0 2px 2px rgb(18 13 26 / 0.2), 0 18px 32px -10px rgb(18 13 26 / 0.55)` | Elevação em hover de figurinha/botão clicável (`pointer: fine`). |
| `--spine-shadow` *(novo em `T-103`)* | `linear-gradient(90deg, rgb(18 13 26 / 0.22) 0%, rgb(18 13 26 / 0.05) 35%, transparent 100%)` | Sombra de dobra central de livro em layouts de página dupla (`≥ 960px`). |

---

## 3. Gramática de Motion e Coreografia (`emil-design-eng` + `choreograph` + `apple-design`)

### 3.1 Curvas e Tempos Oficiais
- `--ease-out`: `cubic-bezier(0.23, 1, 0.32, 1)` — padrão para toda resposta de UI, entradas e fechamentos.
- `--ease-in-out`: `cubic-bezier(0.77, 0, 0.175, 1)` — movimento de elemento já presente em tela.
- `--ease-drawer`: `cubic-bezier(0.32, 0.72, 0, 1)` — gavetas, sheets (`MobileMenu`, comentários de `/curtos`) e virada de página View Transitions.
- `--ease-slap`: `cubic-bezier(0.34, 1.4, 0.64, 1)` — **exclusivo** para a primeira aterrissagem de figurinha na página (`once: true`).
- Durações: `--dur-press: 140ms` · `--dur-fast: 200ms` · `--dur-base: 360ms` · `--dur-slow: 640ms`.

### 3.2 Regras Estritas de Coreografia e Performance
1. **Propriedades de compositor apenas**: animar somente `transform`, `opacity` e `clip-path` pontual. Nunca animar `width`, `height`, `top`, `left`, `margin`, `padding` ou `box-shadow` contínuo em listas.
2. **Frequência governa existência**:
   - **Alta frequência (`100+/dia` — busca, filtros `Próximos/Concluídos/Todos`, troca de abas por setas de teclado)**: **0ms de animação de conteúdo** (troca instantânea e nítida; apenas feedback de cor `150ms` na aba).
   - **Média frequência (`dezenas/dia` — botões, cards, links)**: press `scale(0.97)` em `140ms`, hover lift `-3px` em `200ms` protegido por `@media (hover: hover) and (pointer: fine)`.
   - **Ocasional (modais `<dialog>`, gaveta mobile, sheet de comentários)**: `220ms–420ms` com `@starting-style` a partir de `scale(0.96); opacity: 0` (jamais `scale(0)`). Saída ~20% mais rápida que a entrada.
   - **Raro / Primeira visita (momentos-assinatura)**: *slap* das figurinhas do spread (`stagger` não-uniforme `[0, 45ms, 80ms, 105ms]`), rasgo do pacote holográfico de esports e descolar interativo do `StickerToy`.
3. **Acessibilidade Vestibular (`prefers-reduced-motion: reduce`)**: colapsar toda coreografia de movimento — sem parallax, sem Lenis, sem vídeo automático, sem WebGL no `StickerToy`, números `Roll` exibem valor direto sem rolagem, mantendo transições curtas de foco/cor para compreensão de estado.

---

## 4. Catálogo Completo de Componentes (Fases 1 e 2)

| Componente | Caminho | Estado Atual | Tarefa Responsável | Especificação Resumida |
|---|---|---|---|---|
| `PhiMark`, `Wordmark`, `Owl` | `src/components/brand/Brand.tsx` | Implementado | Revisão em `T-104` | Vetores oficiais de 3 kB com gradiente de 8 stops. |
| `AlbumFolio` | `src/components/album/AlbumFolio.tsx` | **Novo** | `T-103` (Neon) | Cabeçalho editorial de página impressa (`PÁG. NN` · título da seção · indicador direito + fio `1px`). |
| `EngravedPlate` | Interno em `src/components/album/Figurinha.tsx` | **Novo** | `T-103` (Neon) | Fundo vetorial gravado (anéis Φ + cantoneiras + iniciais `Intl.Segmenter`) para figurinhas sem retrato. |
| `Figurinha`, `Slot`, `Roll`, `Lenticular` | `src/components/album/Figurinha.tsx` | Implementado (com bugs) | `T-101` (Hydrogen) + `T-103` (Neon) | Pílula de alto contraste obrigatória em `.fig-n`; `Roll` inicia com valor real acessível; `Lenticular` suporta modo `hoverOnly` para vídeos pesados. |
| `Foil` | `src/components/album/Foil.tsx` | Implementado | Mantido | 5 camadas holográficas reativas a ponteiro/scroll enquanto visível. |
| `StickerToy` | `src/components/album/StickerToy.tsx` | Implementado (sobreposição no hint) | `T-103` (Neon) | Adesivo WebGL2 destacável com `.toy-hint` reposicionado abaixo da área de recorte sem colisão. |
| `Shell` (`Header`, `Ticker`, `MobileMenu`, `Footer`) | `src/components/layout/Shell.tsx` | Implementado (overflow 320px + scroll-hide parcial) | `T-101` (Hydrogen) | Header + Ticker recolhem juntos no scroll descendente; `MobileMenu` acima do ticker (`z-index`) e sem overflow em `320px`. |
| `Confronto`, `Entry`, `DebateDialog`, `Countdown` | `src/components/debate/Duel.tsx` | Implementado (bug `Escape` + `.ent-grid` cinza) | `T-101` (Hydrogen) + `T-104` (Neon) | Bordas colapsadas sem célula cinza; `Escape` determinístico em deep link `?d=`; exibição de contagem/preview de tópicos. |
| `AuthDialog` ("Passaporte OMNIS") | `src/components/auth/AuthDialog.tsx` | Implementado em estilo antigo | `T-105` (Hydrogen) | Reestilizado para `data-surface="paper"`, ficha Ex-Libris com `tablist` acessível, campos `disabled` e CTA Discord. |
| `PresenceBoard` & `FrontsSpread` | `src/pages/Comunidade.tsx` | Placeholder `Pending` | `T-106` (Hydrogen) | Manifesto editorial com *pull quote* em `Instrument Serif`, quadro "Quem está na ágora" (online/em call + toggle vazio) e 6 frentes detalhadas. |
| `EsportsHub` & `ChessClub` | `src/pages/Esports.tsx`, `src/pages/EsportsXadrez.tsx` | Placeholder `Pending` | `T-107` (Neon) | Hub de 4 modalidades + Clube de Xadrez com 3 abas (`Torneios`, `Rankings` com 4 ritmos, `Histórico` com filtros e resumo). |
| `ValorantLineup` | `src/pages/EsportsValorant.tsx` | Placeholder `Pending` | `T-108` (Neon) | Edição dourada/tática, vídeo hero seguro, 3 métricas e 6 slots interativos de função (`01 Duelista`…`06 Reserva`) com ícones SVG táticos e drawer de requisitos. |
| `LenticularReels` | `src/pages/Curtos.tsx` | Placeholder `Pending` | `T-109` (Neon) | Feed vertical `9:16` sincronizado com `/curtos/:id`, navegação teclado/swipe/botões, like otimista, gaveta de comentários com seletor de figurinhas OMNIS e compartilhar. |
| `StageAndCalls` | `src/pages/Calls.tsx` | Placeholder `Pending` | `T-110` (Hydrogen) | `Debate Stage` (sincronizado ao vivo com relógio BRT + redirect condicional de `/calls/debate-stage`), `Ao vivo` com equalizador GPU e 4 cabines da comunidade. |
| `CollectorProfile` | `src/pages/Perfil.tsx` | Placeholder `Pending` | `T-111` (Hydrogen) | Ficha pública `/u/:handle` com cromo do membro, banner, presença, botão de mensagem (gate `AuthDialog`) e 4 abas (`Tudo`, `Textos`, `Fotos`, `Vídeos`). |
| `DevDataSwitcher` | `src/components/dev/DevDataSwitcher.tsx` | **Novo (somente DEV)** | `T-102` / `T-115` (Hydrogen) | Controle flutuante exclusivo de `import.meta.env.DEV` para alternar `?data=default | worst | empty | one` nos testes `Break-UI`. |

---

## 5. Camada "Edição de Luxo High-Ticket" (`D-015`)

Para posicionar a demonstração no patamar comercial de estúdios internacionais (*Studio Freight / Stripe Press / Linear / Awwwards SOTD*), o sistema incorpora os seguintes componentes e físicas obrigatórias (detalhados com código em `docs/EXECUTION-PLAN.md`):

1. **Física 3D de Cromo (`CollectorCard3D` em `Figurinha.tsx`)**:
   - Ativa apenas em `@media (hover: hover) and (pointer: fine)` e sem `prefers-reduced-motion`.
   - `perspective: 900px`; `gsap.quickTo` controla `rotateX` (`±8deg`), `rotateY` (`±10deg`) e variáveis `--spec-x` / `--spec-y` sem re-render React.
   - Camada interna `.fig-art` desloca `translateZ(16px)` e `.fig-n` desloca `translateZ(24px)` com `transform-style: preserve-3d`, gerando profundidade óptica real de cromo laminado.
   - Borda lateral de espessura de papel couché (`box-shadow: 0 1px 0 #d9cdb8, 0 2px 0 #c6b8a0, var(--shadow-sticker)`).

2. **Motor Acústico Tátil (`src/lib/sound.ts` + `<SoundToggle />` no Header)**:
   - **Opt-in estrito** (inicia `muted = true`; botão no header com 3 barras de onda + `aria-pressed`).
   - Síntese Web Audio pura (zero arquivos externos): `playPaperFlip()` (ruído filtrado `18ms`), `playStamp()` (transiente grave `68Hz→32Hz` em `45ms`), `playFoilTear()` (varredura harmônica `220ms`), `playTick()` (impulso `4ms` em `1800Hz`).

3. **Plugins Oficiais GSAP 3.15 (já instalados em `node_modules/gsap/`)**:
   - `SplitText` (`gsap/SplitText`): revelação de títulos display com `mask: "lines"` e `autoSplit: true`.
   - `DrawSVGPlugin` (`gsap/DrawSVGPlugin`): caligrafia vetorial do anel `Φ` e da Coruja de Minerva (`drawSVG: "0% 0%" → "0% 100%"`).
   - `Flip` (`gsap/Flip`): transição espacial contínua de cards (abertura de `DebateDialog`, filtragem de `Rankings` de Xadrez e seleção de vagas em Valorant).
   - `Draggable` (`gsap/Draggable`): tira destacável serrilhada do `BoosterPack` de Esports.

4. **Sistemas de Engajamento e Conversão Executiva**:
   - **`CommandPalette` (`Ctrl+K` / `⌘K`)**: fichário remissivo instantâneo (`0ms` de animação de abertura) indexando debates, debatedores, tópicos filosóficos, modalidades e ações rápidas.
   - **`CollectionTracker` (`src/lib/collection.ts`)**: registra em `sessionStorage` 6 marcos de exploração do visitante (*1. Descolou adesivo · 2. Inspecionou debate · 3. Rasgou pacote esports · 4. Moveu peça no Xadrez · 5. Inspecionou vaga Valorant · 6. Visitou a Ágora*), atualizando um contador discreto no header (`CROMOS 0/6`) e desbloqueando a insígnia holográfica `00 · Coruja de Minerva`.
