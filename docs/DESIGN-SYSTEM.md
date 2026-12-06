# DESIGN-SYSTEM — OMNIS

Autor da direção: **Claude Code** (2026-12-06). Mudanças nesta direção: proponha via Issue `decision` e registre em `docs/DECISIONS.md`.

## 1. Direção artística

**Conceito — "A ágora ao anoitecer".**
A marca já carrega a ideia: o símbolo é um **anel** (a comunidade, *omnis* = todos, a ágora) atravessado por um **eixo** (uma voz, uma tese que se levanta) — e o conjunto lê **Φ**, de *philosophia*. Dentro do anel mora a **coruja de Minerva**, que segundo Hegel "só levanta voo ao anoitecer". Os debates da OMNIS acontecem às 20:00. O site é essa praça noturna: um anel de pessoas em volta de uma pergunta.
O gradiente violeta→ciano não é decoração: **violeta = tese, ciano = antítese, o gradiente = síntese**.

| Campo | Decisão |
|---|---|
| **Mood** | noturno · dialético · elétrico |
| **Tipografia** | **Bricolage Grotesque** = voz da afirmação (display 800, tracking −0,045em, entrelinha 0,88) e UI (400–600). Extremos de peso: 800 para afirmar, 200 para sussurrar (notas, marginália). **Instrument Serif itálico** = voz da pergunta: toda pergunta, citação, ênfase e nome de pensador. Escala fluida razão 1,333 (quarta) com saltos editoriais (display até ~18vw). Labels: Bricolage 600 caixa-alta +0,14em, `tabular-nums`. Sem terceira família. |
| **Cor** | Neutro dominante `ink #0d0d0d` + `paper #f2f2f2`. Violeta `#b455ff` e ciano `#35e0ff` só como polos (tese/antítese, lado A/lado B). O **gradiente** tem um único trabalho: marcar **o eixo** — o que está vivo e o que se pode entrar (CTA Discord, estado AO VIVO, foco). Máx. 4 matizes em uso. |
| **Forma e textura** | Só duas geometrias: **círculo** e **linha** (hairline 1px `#262626`). Raio 0 ou pílula 999px — nunca 8–16px. Divisões por régua, não por card. Grão de filme SVG a 4–6%. Imagens: traço em gradiente (coruja, Φ), partículas generativas, fotos reais da OMNIS apenas onde o original usa. |
| **Motion** | **deliberado** — como um pensamento: ease-out expo/quart, 500–1200ms para entradas, órbitas lentas, traços que se desenham, nada de bounce. Permitido em: hero (anel de partículas), revelação de títulos linha a linha, divisão tese×antítese dos debates, CTA de ingresso, transições de página (anel/íris via View Transitions), ticker. Todo o resto é quieto. `prefers-reduced-motion`: estados finais estáticos, sem WebGL contínuo, sem smooth-scroll. |
| **Fidelidade de marca (inegociável)** | Símbolo Φ (anel branco + eixo em gradiente), wordmark OMNIS®, gradiente violeta→ciano, Bricolage + Instrument Serif itálico, fundo `#0d0d0d`, "think. play. debate.", ticker com bordões ("VEM PRA OMNIS", "NÃO LARPA", "CHANGE MY MIND"…), coruja, pt-BR informal. |

### Proibido (avoid list)
1. Grade de cards idênticos com ícone + título + texto (3 colunas).
2. Glassmorphism, blur de fundo em superfícies, blobs/mesh gradients.
3. Estética gamer RGB, glitch, neon agressivo, fontes "tech".
4. Bustos de mármore / estátuas gregas genéricas e imagens com cara de IA.
5. Cards arredondados 12px com sombra; sombras em geral (profundidade vem de luz e escala).
6. Bounce, confete, spring elástico.
7. Hero centralizado com H1 + dois botões e nada mais (o estado atual).
8. Emoji como ícone (🔒, ●).
9. Gradiente fora do papel "eixo" (texto decorativo em gradiente em todo lugar).
10. Números/membros/eventos inventados exibidos como reais.

### Momentos-assinatura (máx. 2 por página)
- **Home**: (1) *Ágora* — anel de milhares de partículas atravessado por um eixo de luz (Φ vivo); o scroll abre o anel e a coruja se desenha em traço. (2) *Entrar na ágora* — CTA final: atravessar o anel em direção ao Discord.
- **Debates**: (1) *Tese × Antítese* — cada debate é um duelo dividido pelo eixo; violeta à esquerda, ciano à direita. (2) Relógio BRT como contagem regressiva para o próximo debate.
- **Comunidade**: (1) Manifesto tipográfico com perguntas em serif. (2) Presença "quem está na ágora".

### Voz
Curta, direta, jovem, com repertório. Perguntas em vez de slogans. Mistura de "think. play. debate." com "VEM PRO DEBATE". Nunca corporativa.

## 2. Tokens

Fonte de verdade em código: `src/styles/tokens.css` (CSS custom properties expostas ao Tailwind v4 via `@theme`).

### Cor
| Token | Valor | Papel |
|---|---|---|
| `--color-ink` | `#0d0d0d` | fundo base |
| `--color-ink-2` | `#121214` | fundo elevado (dusk) |
| `--color-ink-3` | `#18181b` | superfícies raras (diálogos) |
| `--color-paper` | `#f2f2f2` | texto principal |
| `--color-mute` | `#9a9a9a` | texto secundário (≥ 7:1 sobre ink) |
| `--color-faint` | `#6b6b6b` | metadados não essenciais (≥ 3,7:1 — só texto ≥ 18px ou decorativo) |
| `--color-line` | `#262626` | hairlines |
| `--color-line-2` | `#3a3a3a` | hairline ativa |
| `--color-thesis` | `#b455ff` | polo A / violeta |
| `--color-antithesis` | `#35e0ff` | polo B / ciano |
| `--grad-axis` | `linear-gradient(180deg,#da4bfc,#a5c3fe 40%,#85e9fd 50%,#00e2e9 90%,#00e0f7)` | eixo (vertical, como no símbolo) |
| `--grad-axis-x` | mesmo, 90deg | eixo horizontal |

### Tipografia
| Token | Valor |
|---|---|
| `--font-sans` | `"Bricolage Grotesque Variable", system-ui, sans-serif` |
| `--font-serif` | `"Instrument Serif", Georgia, serif` |
| `--text-micro` | `clamp(.6875rem, .66rem + .1vw, .75rem)` |
| `--text-sm` | `clamp(.8125rem, .79rem + .12vw, .875rem)` |
| `--text-base` | `clamp(1rem, .96rem + .2vw, 1.125rem)` |
| `--text-lg` | `clamp(1.25rem, 1.1rem + .6vw, 1.5rem)` |
| `--text-xl` | `clamp(1.75rem, 1.4rem + 1.5vw, 2.5rem)` |
| `--text-2xl` | `clamp(2.5rem, 1.8rem + 3.2vw, 4.5rem)` |
| `--text-3xl` | `clamp(3.5rem, 2rem + 7vw, 8rem)` |
| `--text-display` | `clamp(4rem, 1rem + 14vw, 17rem)` |
| Tracking display | `-0.045em`; labels `+0.14em` |
| Medida de leitura | `62ch` |

### Espaço e grid
Escala 4px: `--space-1` 4 · 2 8 · 3 12 · 4 16 · 6 24 · 8 32 · 12 48 · 16 64 · 24 96 · 32 128 · 48 192.
Grid editorial de 12 colunas, gutter `clamp(16px, 2vw, 32px)`, margem lateral `clamp(20px, 5vw, 80px)`. Seções: `padding-block: clamp(96px, 14vh, 200px)`.

### Motion
| Token | Valor |
|---|---|
| `--ease-out` | `cubic-bezier(.16, 1, .3, 1)` (expo out) |
| `--ease-in-out` | `cubic-bezier(.65, 0, .35, 1)` |
| `--dur-fast` | `180ms` (hover, foco) |
| `--dur-base` | `420ms` (UI) |
| `--dur-slow` | `900ms` (entradas) |
| `--dur-epic` | `1600ms` (hero, transição de página) |
GSAP usa os mesmos valores (`src/lib/motion.ts`).

### Camadas
`--z-grain 1 · --z-content 2 · --z-header 50 · --z-overlay 80 · --z-dialog 90 · --z-toast 100`.

## 3. Componentes (inventário alvo)
| Componente | Descrição | Dono |
|---|---|---|
| `PhiMark` | Símbolo Φ em SVG (anel + eixo gradiente), animável (desenho do anel, giro do eixo, revelação da coruja) | Claude Code |
| `Wordmark` | OMNIS® SVG leve substituindo o WebP de 1,3 MB | Claude Code |
| `Header` / `Nav` / `MobileMenu` | Navegação principal, CALLS, conta; menu mobile em tela cheia | Claude Code |
| `Ticker` | Marquee de bordões + próximo debate, pausável, reduced-motion = estático | Claude Code |
| `DiscordCTA` | CTA de ingresso (pílula com eixo gradiente; variante gigante "atravessar o anel") | Claude Code |
| `RevealText` | Títulos revelados por linha (SplitText) | Claude Code |
| `AgoraCanvas` | Hero WebGL (Three.js) com fallback SVG | Claude Code |
| `DebateDuel` | Debate como duelo tese × antítese | Claude Code |
| `DebateCalendar`, `DebateTimeline`, `DebateDialog`, `BrtClock` | Agenda completa | Claude Code |
| `Button`, `Tag`, `Status` | Primitivos | Claude Code |
| `Dialog` | `<dialog>` nativo com transição | livre |
| `PresenceList` | Quem está online (mock rotulado) | Codex |
| `GameCard`, `RosterSlot`, `ChessHub` | Esports | Codex |
| `ReelsFeed` | Curtos | Codex |
| `StageCard`, `CallRoom` | Calls | Codex |
| `AuthDialog` | Conta (demo, sem coleta de credenciais) | Codex |
| `DemoBadge` | Selo "dados de demonstração" | Claude Code |
