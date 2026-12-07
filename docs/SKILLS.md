# SKILLS & FERRAMENTAS — Inventário Real Auditado no Ambiente

Autor: **Antigravity/Carbon** · Data: `2026-12-06`
Escopo: mapeamento verificado em disco (`C:\Users\fferc\`) de todas as skills, servidores MCP, bibliotecas de referência e ferramentas CLI citadas na missão. **Nenhuma ferramenta abaixo foi presumida: caminhos, binários e status refletem a inspeção física real do sistema.**

---

## 1. Resumo Executivo de Disponibilidade por Runtime

O ambiente local possui três árvores principais de customização de agentes:
1. `C:\Users\fferc\.agents\skills\` — skills compartilhadas multiagente (nativas no **Antigravity**).
2. `C:\Users\fferc\.claude\skills\` e `C:\Users\fferc\.claude\plugins\` — catálogo completo de skills e plugins (espelhado também em `C:\Users\fferc\.codex\skills\`). **Acessíveis diretamente por leitura de arquivo (`read_file`) pelo Antigravity (Carbon, Neon e Hydrogen)**!
3. `C:\Users\fferc\.gemini\antigravity\builtin\skills\` — skills internas da plataforma Antigravity.

> [!IMPORTANT]
> **Como Neon e Hydrogen devem ativar skills instaladas fora de `.agents\skills\`:**
> Mesmo quando uma skill reside em `C:\Users\fferc\.claude\skills\<nome>\SKILL.md` e não aparece na lista curta automática do prompt de sistema do Antigravity, o arquivo está presente localmente no disco. **Neon e Hydrogen DEVEM chamar `read_file` no caminho absoluto listado nas tabelas abaixo antes de iniciar cada tarefa.**

---

## 2. Skills Obrigatórias em Todas as Sessões

| Skill | Status | Caminho Real Verificado (`SKILL.md`) | Binário / Runtime Associado | Uso por Carbon nesta Sessão & Regra para Neon/Hydrogen |
|---|---|---|---|---|
| **Caveman** | Instalada | `C:\Users\fferc\.claude\skills\caveman\SKILL.md`<br>*(plugin completo v5.1.0 em `C:\Users\fferc\.claude\plugins\cache\caveman\caveman\5.1.0\skills\`)* | Instrução comportamental (sem binário externo obrigatório) | **Lida e aplicada por Carbon:** comunicação direta no chat sem floreios; prosa técnica completa preservada em todos os artefatos persistidos (`docs/*.md`, commits, PRs). **Regra Neon/Hydrogen:** manter respostas de chat concisas e jamais abreviar código, tokens ou documentação persistida. |
| **Graphify** | Instalada + CLI funcional | `C:\Users\fferc\.claude\skills\graphify\SKILL.md`<br>`C:\Users\fferc\.codex\skills\graphify\SKILL.md` | CLI: `C:\Users\fferc\.local\bin\graphify.exe`<br>MCP bin: `C:\Users\fferc\.local\bin\graphify-mcp.exe`<br>Python venv: `C:\Users\fferc\AppData\Roaming\uv\tools\graphifyy\Scripts\python.exe` | **Lida e executada por Carbon:** extração AST real sobre `claude/foundation` identificou **93 arquivos** (43 código, 14 docs, 34 imagens, 2 vídeos), **233 nós AST, 565 arestas e 8 comunidades**, mapeando os *God Nodes* (`Home.Component`, `DiscordCTA`, `Pending`, `Confronto`, `Debates.Component`, `Slot`, `PhiMark`, `Entry`). **Atenção Windows:** não rodar `uv run --with graphifyy` (tenta compilar `tree-sitter` exigindo MSVC); usar sempre o Python pronto da tool em `C:\Users\fferc\AppData\Roaming\uv\tools\graphifyy\Scripts\python.exe` ou `graphify.exe`. |
| **Ponytail** | Instalada (Skill) / CLI ausente | `C:\Users\fferc\.claude\skills\ponytail\SKILL.md`<br>*(sub-skills `ponytail-audit`, `ponytail-debt`, `ponytail-review` em `C:\Users\fferc\.claude\plugins\synced\...\ponytail\skills\`)* | `ponytail` CLI **não está no PATH**; opera integralmente via protocolo do `SKILL.md` | **Lida e aplicada por Carbon:** princípio *smallest complete change*, reutilização estrita dos primitivos já construídos (`Figurinha`, `Slot`, `Foil`, `Duel`, `Shell`), zero dependências npm novas desnecessárias, e fechamento de turno reportando riscos/itens não verificados. |

---

## 3. Skills de Frontend, Design e Direção Artística

| Skill Solicitada | Status | Caminho Real Verificado | Aplicação Efetiva no Projeto OMNIS |
|---|---|---|---|
| **Design Taste Frontend** (`taste-skill` v2.5.1) | Instalada | `C:\Users\fferc\.claude\skills\taste-skill\SKILL.md` | **Lida por Carbon.** Define régua anti-slop, bordas laterais iguais (`.wrap`), microinterações de hover/press discretas, limite estrito de contextos WebGL (máx. 4; OMNIS usa apenas 1 no `StickerToy`) e checklists de viewport (`1440, 1024, 768, 390, 320`). *Nota:* a regra genérica anti-violeta do `taste-skill` é explicitamente substituída pelo compromisso de marca da OMNIS (`PRODUCT.md` + `impeccable`: "The brief wins — honor pinned palettes"). |
| **Impeccable** (v4.13.1) | Instalada | `C:\Users\fferc\.claude\skills\impeccable\SKILL.md` | **Lida por Carbon.** Origem do contrato `.impeccable/direction-round.json` e `.impeccable/surfaces/src-pages-home-tsx.md`. Define modos de superfície: **Persuade** (`/`), **Operate** (`/debates`, `/esports/xadrez`, `/calls`), **Read** (`/comunidade`) e **Experience** (`/curtos`, `/esports/valorant`). |
| **Frontend Design** | Instalada | `C:\Users\fferc\.claude\skills\frontend-design\SKILL.md` | **Lida por Carbon.** Fundamenta o banimento de clichês de IA (cards SaaS repetidos, eyebrows automáticos sem função, numeração ornamental onde não há sequência real — no álbum, a numeração é legítima porque páginas e cromos formam catálogo sequencial). |
| **Frontend UI Engineering** | Instalada | `C:\Users\fferc\.claude\skills\frontend-ui-engineering\SKILL.md` | **Lida por Carbon.** Prioridade semântica HTML nativa (`<dialog>`, `<button>`, `<table>`, `<nav>`, `<time>`), CSS de baixa especificidade sem `!important`, ciclo completo de estados (default, hover, focus-visible, active, empty, disabled). |
| **Awesome Design MD** | Instalada + Repo de 134 sistemas | Skill: `C:\Users\fferc\.claude\skills\awesome-design-md\SKILL.md`<br>Acervo: `C:\Users\fferc\design-references\awesome-design-md\design-md\` | **Lida por Carbon.** Biblioteca local com 134 contratos `DESIGN.md` reais (incluindo `linear.app`, `figma`, `stripe`, `vercel`, `wise`, `nintendo-2001`, `playstation`, `theverge`, `wired`) disponível para consulta de tabelas tipográficas e densidade editorial. |
| **Emil Design Engineering** | Instalada | `C:\Users\fferc\.claude\skills\emil-design-eng\SKILL.md` | **Lida por Carbon.** Base das curvas `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`, feedback `:active { transform: scale(0.97) }`, entrada de modais com `@starting-style` (`scale(0.96)`, nunca `scale(0)`), proibição de `transition: all` e durações `< 300ms` para UI interativa. |
| **Apple Design** | Instalada | `C:\Users\fferc\.claude\skills\apple-design\SKILL.md` | **Lida por Carbon.** Resposta no `pointerdown`, rastreamento 1:1 em gestos (`StickerToy` e swipe de `/curtos`), consistência espacial (gavetas entram e saem pelo mesmo eixo), tracking negativo em display e positivo em micro-rótulos, e respeito a `prefers-reduced-motion`. |
| **Brand Design** | Instalada | `C:\Users\fferc\.claude\skills\brand-design\SKILL.md`<br>*(+ `C:\Users\fferc\.claude\skills\brand\SKILL.md`)* | **Lida por Carbon.** *Kill test* de marca: Φ, wordmark OMNIS®, coruja de Minerva e gradiente violeta→ciano nunca são redesenhados arbitrariamente nem usados como papel de parede sem função. |
| **Typography** | Instalada | `C:\Users\fferc\.claude\skills\typography\SKILL.md` | **Lida por Carbon.** Regras de medida real de linha (`45–75` caracteres, `62ch`), proteção de regiões literais, `tabular-nums` obrigatório em contadores/relógios/tabelas de rating, e pareamento estrutural `Bricolage Grotesque` + `Instrument Serif` itálico. |
| **Editorial Design** | Instalada (Nativa AGY) | `C:\Users\fferc\.agents\skills\editorial-design\SKILL.md` | **Lida por Carbon.** Define ritmo de publicação impressa (fólios de página, citações destacadas *pull quotes*, `text-wrap: balance` em títulos, `text-wrap: pretty` em parágrafos, `hyphens: auto` com `lang="pt-BR"`, colunas de leitura `640–720px` em `/comunidade`). |
| **Creative Direction** | Instalada (Nativa AGY) | `C:\Users\fferc\.agents\skills\creative-direction\SKILL.md` | **Lida e executada por Carbon.** Estrutura o contrato de 8 campos em `docs/DESIGN-SYSTEM.md` §1 e valida que os elementos inegociáveis da marca apareçam em `390px` sem rolagem. |
| **Visual Composition** | Instalada (Nativa AGY) | `C:\Users\fferc\.agents\skills\visual-composition\SKILL.md` | **Lida e executada por Carbon.** Um ponto focal por viewport, recomposição real entre `1440` (12 cols), `768–1199` (8 cols) e `<768` (4 cols), uso de `100svh` no Safari iOS, proibição de `100vw` com risco de overflow horizontal. |
| **Theme Factory** | Instalada | `C:\Users\fferc\.claude\skills\theme-factory\SKILL.md` | **Lida por Carbon.** Referência de empacotamento cromático; no projeto OMNIS não se aplicam os 10 temas pré-prontos (Ocean Depths etc.), pois a paleta oficial da marca + papéis do álbum já constituem o tema proprietário. |
| **Web Design Guidelines** | Instalada | `C:\Users\fferc\.claude\skills\web-design-guidelines\SKILL.md`<br>Regras: `C:\Users\fferc\.claude\skills\web-design-guidelines\references\command.md` | **Lida por Carbon.** Checklist Vercel Web Interface Guidelines obrigatório nas revisões de código das Ondas 2 a 4. |
| **Accessibility Engineering** | Instalada (Nativa AGY) | `C:\Users\fferc\.agents\skills\accessibility-engineering\SKILL.md` | **Lida e executada por Carbon.** Base da auditoria WCAG 2.2 AA (contraste 4,5:1 texto / 3:1 UI, alvos ≥ 24×24px e 44×44px touch, um único `<h1>` por rota, WAI-ARIA `tablist` com setas em `/esports/xadrez`, `/u/:handle` e `AuthDialog`, foco restaurado em `<dialog>`). |
| **Frontend App Builder** | Instalada (Nativa AGY) | `C:\Users\fferc\.agents\skills\frontend-app-builder\SKILL.md` | **Lida por Carbon.** Exige inspeção pixel a pixel das telas renderizadas no navegador em múltiplos viewports e proíbe controles inertes ou placeholders visuais com cara de rascunho. |
| **High-End Visual Design** *( complementar encontrada )* | Instalada | `C:\Users\fferc\.claude\skills\high-end-visual-design\SKILL.md` | **Lida por Carbon.** Garante contrato estrito de tokens (zero hex cru solto dentro de novos componentes) e eliminação de ornamentos de IA. |

---

## 4. Componentes, Registries e Referências de UI

| Recurso Citado | Status Real no Ambiente | Localização / Como Acessar | Papel na Arquitetura OMNIS |
|---|---|---|---|
| **React Bits** | **Sem skill/MCP global** · **Vendorizado no projeto** | Código adaptado já presente em:<br>- `src/components/album/vendor/StickerPeel.tsx` + `.css` (*Sticker Peel* WebGL2 holo)<br>- `src/components/album/Figurinha.tsx` (`Roll`, inspirado em *Counter*) | **Não reinstalar.** Usar e refinar os componentes já integrados (`StickerToy`, `Roll`). |
| **21st.dev Magic** | **Plugin + 7 Skills instaladas** · MCP configurado em `.claude.json` / `.codex` | Skills em `C:\Users\fferc\.claude\plugins\cache\21st\21st\0.4.1\skills\`:<br>`21st-ai`, `21st-cli-use`, `21st-design-sync`, `21st-registry`, `21st-ui-build`, `21st-ui-explore`, `21st-ui-review`<br>+ Código adaptado em `src/components/album/Foil.tsx` (*Iridescent Foil* por `dqnamo`) | **Lida por Carbon.** `Foil.tsx` já implementa o foil holográfico de 5 camadas adaptado para o gradiente OMNIS. Não invocar geração paga/hospedada do 21st sem necessidade. |
| **OriginKit** | **Sem skill local** · URL MCP presente apenas em `.claude.json` / `.codex` (`https://mcp.originkit.dev/mcp`) | Não conectado nativamente ao runtime Antigravity | O projeto possui Design System autoral em CSS puro + Tailwind v4; não depende de OriginKit para execução. |
| **Skiper UI** | **Não instalada localmente** | Nenhum diretório, skill ou pacote encontrado em `C:\Users\fferc\` | Registrada como ausente. Efeitos de coleção/leque já são cobertos nativamente por `GSAP` + `Foil` + `StickerPeel`. |
| **Cult UI** | **Não instalada localmente** | Nenhum diretório, skill ou pacote encontrado em `C:\Users\fferc\` | Registrada como ausente. Não tentar importar pacotes inexistentes. |
| **Magic UI** | **Skill instalada** + MCP configurado em `.claude.json` / `.codex` | `C:\Users\fferc\.claude\skills\magic-ui\SKILL.md` | **Lida por Carbon.** Exige `components.json` do shadcn; como o OMNIS usa primitivos autorais enxutos sem Radix/Framer Motion (`D-003`), **não** rodar `shadcn add @magicui/*` (que puxaria `framer-motion` violando `D-003`). Usar apenas como referência conceitual se necessário. |
| **shadcn/ui** | **Skill instalada** + CLI via `npx.cmd shadcn@latest` | `C:\Users\fferc\.claude\skills\shadcn\SKILL.md` | **Lida por Carbon.** O projeto OMNIS **não** usa `components.json` nem tema genérico shadcn para evitar aparência padronizada; contudo, as regras de composição acessível de formulários, tabelas e abas da skill foram absorvidas nas especificações de `T-105`, `T-107` e `T-111`. |
| **Context7** | **Sem skill local** · MCP HTTP em `.claude.json` / `.codex` (`https://mcp.context7.com/mcp`) | No Antigravity, usar `search_web` ou leitura direta de `node_modules/<pkg>/` (`react-router`, `gsap`, `lenis`, `tailwindcss`) para confirmar assinaturas de API exatas | **Dica prática para Neon/Hydrogen:** os tipos exatos de `react-router@^8.5.3` e `gsap@^3.15.1` estão instalados localmente em `node_modules/` — inspecione os `.d.ts` locais para zero alucinação de API. |

---

## 5. Skills de Motion, Coreografia, Gestos e Stress Test

Todas as 9 skills solicitadas (mais a suíte `gsap-*` e `break-ui`) **estão instaladas localmente** e foram lidas por **Antigravity/Carbon**:

| Skill | Status | Caminho Real Verificado (`SKILL.md`) | Papel Obrigatório na Execução |
|---|---|---|---|
| **Animate** | Instalada | `C:\Users\fferc\.claude\skills\animate\SKILL.md` | Gate de construção: frequência → propósito → ferramenta mais barata (CSS transition > `@starting-style` > CSS animation > WAAPI > GSAP) → apenas `transform`/`opacity`/`clip-path`. Obrigatória em `T-104`, `T-108`, `T-109`, `T-112`. |
| **Choreograph** | Instalada | `C:\Users\fferc\.claude\skills\choreograph\SKILL.md` | Coordenação em grupo: 1 entrada por container, papéis Lead/Support/Decoration/Static, staggers não-uniformes `30–80ms` (`≤300ms` total em UI de operação), zero bloqueio de clique. Obrigatória em `T-104`, `T-107`, `T-112`. |
| **Animation Performance** | Instalada | `C:\Users\fferc\.claude\skills\animation-performance\SKILL.md` | Orçamento de `8ms` (120Hz) / `16.7ms` (60Hz): proibido animar `width/height/padding/margin/top/left/box-shadow` ou variáveis CSS herdadas em containers com muitos filhos; zero `setState` por frame em `pointermove`/`scroll`. Obrigatória em `T-109`, `T-112`. |
| **Animation Vocabulary** | Instalada | `C:\Users\fferc\.claude\skills\animation-vocabulary\SKILL.md` | Glossário padronizado usado nas especificações de `docs/EXECUTION-PLAN.md` (*Pop in*, *Number ticker*, *Origin-aware animation*, *View transition*, *Rubber-banding*). |
| **Find Animation Opportunities** | Instalada | `C:\Users\fferc\.claude\skills\find-animation-opportunities\SKILL.md` | Usada por Carbon para selecionar os poucos momentos de alto impacto (virada de página, *slap* único de figurinhas, abertura do pacote esports, equalizador de palco, curtida tátil em `/curtos`) e rejeitar animações em filtros/busca/teclado. |
| **Improve Animations** | Instalada | `C:\Users\fferc\.claude\skills\improve-animations\SKILL.md` | Metodologia *audit-then-plan* usada por Carbon para especificar valores exatos de curvas e tempos para modelos executores sem margem de improviso. |
| **Review Animations** | Instalada | `C:\Users\fferc\.claude\skills\review-animations\SKILL.md`<br>Catálogo: `C:\Users\fferc\.claude\skills\review-animations\STANDARDS.md` | Gate de aprovação em `T-112`: qualquer `transition: all`, `scale(0)`, `ease-in` em UI ou ausência de `@media (hover: hover) and (pointer: fine)` reprova a tarefa. |
| **Remove Animations** | Instalada | `C:\Users\fferc\.claude\skills\remove-animations\SKILL.md` | Usada para cortar excessos (ex.: proibição de animação na digitação de busca, troca de abas por teclado ou múltiplos vídeos pesados simultâneos). |
| **Gestures** | Instalada | `C:\Users\fferc\.claude\skills\gestures\SKILL.md` | Regra de duas fases (Track 1:1 sem transição + Release com velocidade/snap) obrigatória para o swipe vertical e gaveta de comentários em `/curtos` (`T-109`). |
| **GSAP Suite** (`gsap-core`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-performance`) | Instalada | `C:\Users\fferc\.claude\skills\gsap-react\SKILL.md` *(e irmãs em `.claude\skills\gsap-*`)* | Uso correto de `gsap.context()` via `useGsap(scope, reduced)` em `src/lib/motion.ts` com limpeza garantida (`ctx.revert()`). |
| **Break UI** *(complementar essencial)* | Instalada | `C:\Users\fferc\.claude\skills\break-ui\SKILL.md`<br>Catálogo: `C:\Users\fferc\.claude\skills\break-ui\CATALOG.md` | Obrigatória em `T-102` e `T-113`: testes com nomes compostos longos, handles sem quebra, contagens `0`/`1`/`9.999` e zoom `200%` via `?data=worst` (somente em dev). |

---

## 6. MCPs, CLIs e Ferramentas do Sistema — Estado Real de Conexão

> [!WARNING]
> **Distinção fundamental de ambiente:** Os arquivos `C:\Users\fferc\.claude.json` e `C:\Users\fferc\.codex\config.toml` declaram 17–18 servidores MCP para sessões do **Claude Code** e **Codex**. No runtime **Antigravity** (onde **Carbon**, **Neon** e **Hydrogen** operam), `list_plugin_accounts` confirma que **não há plugins MCP externos autenticados na sessão Antigravity**; em compensação, o Antigravity possui **subagentes nativos (`browser`, `image-generator`, `research`)** e acesso direto às **CLIs autenticadas no sistema operacional**.

| Ferramenta / MCP Citado | Estado em Claude Code / Codex | Estado Real no Antigravity (Carbon / Neon / Hydrogen) | Como Utilizar Corretamente na Execução |
|---|---|---|---|
| **Navegador / Inspeção Visual (`Chrome DevTools` / `Playwright`)** | MCPs `chrome-devtools` e `playwright` configurados via `cmd` stdio (`playwright` CLI global ausente no PATH) | **Nativo e ativo via subagente `browser`** (testado e validado por Carbon em `localhost:5173` e `omnis.gg`) + CLIs globais **`lighthouse.cmd`** e **`axe.cmd`** instaladas em `C:\Users\fferc\AppData\Local\Programs\node-v24.23.0-win-x64\` | Para inspeção visual, cliques, screenshots multi-viewport e medição de DOM/contraste: delegar ao subagente **`browser`** (`Model: "flash"`). Para auditoria CLI automatizada: rodar `axe.cmd` e `lighthouse.cmd`. |
| **GitHub** | MCP `github` stdio configurado | **Ativo e autenticado via CLI `gh`** (`C:\Users\fferc\AppData\Local\Programs\bin\gh.exe`, conta `tux-byte`, escopos `gist, read:org, repo, workflow`) + `git.exe` | Usar `git` e `gh` (`gh pr create`, `gh pr view`, `gh pr comment`, `gh issue comment`) diretamente via `run_command`. |
| **Cloudflare** | MCP HTTP `https://mcp.cloudflare.com/mcp` em `.claude.json` | `wrangler` global ausente no PATH, mas executável via `pnpm.cmd dlx wrangler@latest` (script `pnpm deploy` já configurado em `package.json`) | Em `T-114`, rodar `pnpm.cmd dlx wrangler whoami` para verificar sessão OAuth; se não autenticado, solicitar ao usuário login interativo único (`pnpm.cmd dlx wrangler login`) antes de `pnpm.cmd run deploy`. |
| **Figma** | MCP HTTP `https://mcp.figma.com/mcp` + skills `figma-*` em `.claude\plugins\synced\` | Plugin disponível no Marketplace (`antigravity-plugins-partners/plugin/figma`), **não instalado/autenticado** na sessão atual; não há arquivo Figma oficial da OMNIS | A fonte visual de verdade são os assets oficiais em `public/assets/original/` e o contrato em `docs/DESIGN-SYSTEM.md`. Não há dependência de Figma para executar `T-101`…`T-114`. |
| **Canva** | MCP HTTP `https://mcp.canva.com/mcp` apenas em `.codex\config.toml` | **Não conectado** no Antigravity; desnecessário para código de UI | Não aplicável à implementação React/CSS. |
| **Tavily / Pesquisa Web** | MCPs `tavily`, `exa`, `firecrawl`, `parallel-search` em `.claude.json` | **Nativo e ativo via tool `search_web`** do Antigravity | Usar `search_web` para qualquer consulta externa pontual de documentação. |
| **Automação Windows** | Binário `C:\Users\fferc\.local\bin\windows-mcp.exe` + skills `local-powershell-automation`, `local-windows-desktop-automation` em `.claude\skills\` | **PowerShell 5.1 nativo (`run_command`)** + subagente `browser` | Usar PowerShell nativo com cmdlets (`Get-ChildItem`, `Select-String`, `pnpm.cmd`) sem encadeadores bash (`&&`/`||`). |
| **Geração de Imagens** | Skill `baoyu-image-gen` (`C:\Users\fferc\.claude\skills\baoyu-image-gen\SKILL.md`, exige chaves de API e `EXTEND.md`) | **Nativo e ativo via subagente `image-generator`** do Antigravity | **Atenção à restrição de marca (`PRODUCT.md` / `D-005`):** nunca gerar retratos falsos de debatedores ou membros nem arte genérica com cara de IA. Usar `image-generator` **somente** se uma textura/selo gráfico abstrato auxiliar for estritamente necessário; priorizar SVG vetorial limpo e assets ofinais de `public/assets/original/`. |
| **Node / Gerenciadores / Python** | Ativos | `node` `v24.23.0`, `pnpm.cmd`, `npx.cmd`, `python` `3.13`, `uv.exe` (`C:\Users\fferc\.local\bin\uv.exe`) | Todos operacionais e verificados. |

---

## 7. Matriz Rápida: Quais Skills Ler por Tarefa (`T-101`…`T-114`)

| Tarefa | Executor | Skills Obrigatórias (`read_file` antes de codar) |
|---|---|---|
| **Todas** | Neon & Hydrogen | `caveman`, `ponytail`, `graphify` (consultar mapa AST em `docs/ARCHITECTURE.md`) |
| `T-101` | Hydrogen | `accessibility-engineering`, `frontend-ui-engineering`, `web-design-guidelines` |
| `T-102` | Hydrogen | `break-ui` (+ `CATALOG.md`), `frontend-ui-engineering` |
| `T-103` | Neon | `creative-direction`, `editorial-design`, `typography`, `brand-design`, `high-end-visual-design` |
| `T-104` | Neon | `impeccable`, `visual-composition`, `editorial-design`, `choreograph`, `emil-design-eng`, `gsap-react` |
| `T-105` | Hydrogen | `accessibility-engineering`, `frontend-ui-engineering`, `shadcn` (`rules/forms.md` conceitual), `emil-design-eng` |
| `T-106` | Hydrogen | `editorial-design`, `visual-composition`, `typography`, `accessibility-engineering` |
| `T-107` | Neon | `impeccable` (modo *Operate*), `visual-composition`, `accessibility-engineering`, `typography`, `choreograph` |
| `T-108` | Neon | `impeccable` (modo *Experience*), `brand-design`, `visual-composition`, `animation-performance`, `accessibility-engineering` |
| `T-109` | Neon | `gestures`, `apple-design`, `emil-design-eng`, `animation-performance`, `accessibility-engineering` |
| `T-110` | Hydrogen | `impeccable` (modo *Operate*), `frontend-ui-engineering`, `accessibility-engineering`, `animate` |
| `T-111` | Hydrogen | `visual-composition`, `accessibility-engineering`, `typography`, `frontend-ui-engineering` |
| `T-112` | Neon | `review-animations` (+ `STANDARDS.md`), `choreograph`, `animation-performance`, `remove-animations` |
| `T-113` | Hydrogen | `break-ui`, `accessibility-engineering`, `web-design-guidelines`, `frontend-app-builder` |
| `T-114` | Hydrogen | `verification-before-completion` (`C:\Users\fferc\.claude\skills\verification-before-completion\SKILL.md`) |
