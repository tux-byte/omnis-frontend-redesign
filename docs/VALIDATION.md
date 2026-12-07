# VALIDATION — Auditoria Crítica de Baseline & Protocolo de Aprovação

Autor: **Antigravity/Carbon** · Data: `2026-12-06`
Superfícies auditadas ao vivo no navegador:
1. Frontend em desenvolvimento: `http://localhost:5173` (worktree `claude/foundation`, PR #3, commit `76ddde6`).
2. Site oficial de referência: `https://omnis.gg` (rotas `/`, `/comunidade`, `/debates`, `/esports`, `/esports/xadrez`, `/esports/valorant`, `/curtos`, `/calls` e diálogo de conta).

---

## PARTE 1 — Auditoria Crítica do Estado Atual (`ETAPA 3`)

### 1.1 Avaliação Multidimensional (Régua Awwwards SOTD)

| Dimensão | Nota Atual | Diagnóstico Crítico Fundamentado | Meta Pós-Execução (`T-101`…`T-114`) |
|---|---|---|---|
| **1. Identidade visual** | `7,5 / 10` | O conceito de álbum impresso com cromo holográfico (`Foil`) e borda cortada em papel (`#f4efe6`) rompe com sucesso o clichê dark-SaaS rejeitado. Contudo, a alternância abrupta de paredes `100vw` violeta (`#b455ff`) e ciano (`#35e0ff`) achata a sofisticação editorial da marca. | Proporção `85%` papel/noite (`#120d1a` e `#f4efe6`) · `15%` chapas litográficas emolduradas + textura couché + fólio e lombada de livro. |
| **2. Originalidade** | `8,5 / 10` | Altíssimo potencial autoral: transformar debates semanais de Discord em confrontos de figurinhas colecionáveis com slot vazio `Nº 000 · FALTA VOCÊ` e adesivo WebGL2 destacável (`StickerToy`) é memorável e único no segmento. | Lapidar os detalhes de impressão (`<EngravedPlate />`, `<AlbumFolio />`, Passaporte OMNIS, Reels lenticulares) para que a ideia sustente todas as 9 rotas. |
| **3. Direção artística** | `6,8 / 10` | Metade do sistema parece um almanaque tátil (`Temporada de debates` em papel creme); a outra metade parece landing page chapada (`Criadores` e `Esports` sem moldura editorial) ou resto do tema descartado (`AuthDialog` escuro arredondado). | Coesão 100% em todas as rotas e modais sob o contrato **"Almanaque Colecionável da Ágora"** (`D-009`, `D-013`). |
| **4. Hierarquia tipográfica** | `6,2 / 10` | **Perda crítica na reescrita `76ddde6`:** a fonte `Instrument Serif` itálica — assinatura filosófica de `omnis.gg` em `think. play. debate.` — quase desapareceu, deixando apenas `Bricolage` condensada caixa-alta em toda a página (tom excessivamente esportivo, pouco filosófico). Além disso, `.fig-note` cai a `11px` no mobile. | Restaurar tensão dialética `Bricolage` condensada (tese/catalogação) × `Instrument Serif` itálica (pergunta/filosofia); piso mínimo absoluto de `12px` (`0.75rem`) em toda a UI. |
| **5. Composição visual** | `6,5 / 10` | Três falhas visíveis em tela: (a) `.ent-grid` deixa retângulos cinzas mortos sempre que a contagem não é múltipla das colunas; (b) `Criadores` deixa ~40% da largura vazia à direita sem intenção; (c) `.toy-hint` (`"ARRASTE E DESCOLE"`) colide sobre o logo da figurinha no `StickerToy`. | Grades com bordas colapsadas sem sobra cinza; composição editorial equilibrada em 12 colunas; zero colisões ópticas. |
| **6. Animações e microinterações** | `7,4 / 10` | Bons acertos: `StickerPeel` WebGL2 fluido, abertura do pacote `.pack` no scroll, press `scale(0.97)` nos botões e `View Transitions` de página. Falhas: `Roll` de membros inicia travado em `0.000` antes do observer; header recolhe deixando o `Ticker` flutuando solto no topo da janela. | `Roll` verdadeiro desde o frame zero; header+ticker solidários no scroll; coreografia auditada contra os 10 padrões de `review-animations`. |
| **7. Responsividade** | `6,8 / 10` | Páginas base sem overflow horizontal em `1440/1024/768/390/320`, porém abrir o `MobileMenu` em `320×568` corta o botão `"ENTRAR NO DISCO..."` e gera barra horizontal; em `1024px` a Home exibe 3 colunas com célula cinza órfã. | Recomposer sem overflow em `320px` até `1440px` (incluindo modais, gavetas e zoom `200%`). |
| **8. Acessibilidade** | `7,0 / 10` | Bons fundamentos (`skip link`, `<dialog>` nativo, `prefers-reduced-motion`), mas há 4 violações reais: número `00` da figurinha `00 OMNIS` com contraste **`1,19:1`** (ilegível); `Escape` falha ao abrir `/debates?d=...` via deep link direto; links `.hit` nas entradas têm altura `23px` (`< 24px` WCAG 2.5.8); `--color-faint` sobre `--color-ink-3` cai a `4,07:1`. | `100` no Lighthouse Accessibility e **`0` violações** no `@axe-core/cli` em todas as rotas. |
| **9. Performance** | `7,8 / 10` | Bundle leve após remoção de `three.js` e apenas `1` contexto WebGL2, mas a Home baixa `valorant_background_omnis.mp4` (**`6,51 MB`**) dentro de uma miniatura de `220px`, disparando `net::ERR_ABORTED` ao rolar. | Eliminar download automático do vídeo de `6,5 MB` na Home (`D-010`); Lighthouse Performance `≥ 92` mobile / `≥ 98` desktop. |
| **10. Fidelidade à marca OMNIS** | `7,2 / 10` | Símbolo `Φ`, coruja, paleta e bordões preservados, mas a ausência de `Instrument Serif` em `debate.` e a falta das 7 rotas da Fase 2 (`/comunidade`, `/esports*`, `/curtos`, `/calls`, `/u/:handle`) impedem a apresentação completa aos líderes da OMNIS. | 100% das rotas públicas de `omnis.gg` navegáveis, funcionais e reconhecíveis na primeira dobra. |
| **11. Consistência de componentes** | `6,9 / 10` | `DebateDialog` usa papel creme do álbum enquanto `AuthDialog` usa caixa roxa-escura antiga; figurinhas `ink` têm pílula de contraste em `.fig-n`, mas figurinha `foil` com arte escura não tem. | Sistema unificado de superfícies, diálogos, badges e tabelas em 100% dos componentes. |

---

### 1.2 Matriz de Contraste Medido (WCAG 2.2)

| Par de Cores Auditado | Frente | Fundo | Razão Medida | Status Atual | Ação Arquitetada |
|---|---|---|---|---|---|
| Texto principal sobre noite | `#f4efe6` (`--color-paper`) | `#120d1a` (`--color-ink`) | **15,95 : 1** | Aprovado (AAA) | Manter |
| Tinta principal sobre papel couché | `#120d1a` (`--color-ink-on`) | `#f4efe6` (`--color-paper`) | **15,95 : 1** | Aprovado (AAA) | Manter |
| Tinta principal sobre chapa ciano | `#120d1a` (`--color-ink-on`) | `#35e0ff` (`--color-cyan`) | **11,54 : 1** | Aprovado (AAA) | Manter |
| Tinta suave sobre papel couché | `#3b2f4d` (`--color-ink-soft`) | `#f4efe6` (`--color-paper`) | **10,20 : 1** | Aprovado (AAA) | Manter |
| Texto secundário sobre noite | `#b3a9c2` (`--color-mute`) | `#120d1a` (`--color-ink`) | **8,10 : 1** | Aprovado (AAA) | Manter |
| Tinta suave sobre chapa ciano | `#3b2f4d` (`--color-ink-soft`) | `#35e0ff` (`--color-cyan`) | **7,38 : 1** | Aprovado (AAA) | Manter |
| Tinta principal sobre chapa violeta | `#120d1a` (`--color-ink-on`) | `#b455ff` (`--color-violet`) | **4,95 : 1** | Aprovado (AA) | Manter peso `≥ 550`; proibido usar `--color-ink-soft` sobre `violet` |
| Metadado `--color-faint` sobre `ink` | `#8a7f9b` | `#120d1a` | **4,86 : 1** | Limítrofe AA | Clarear `--color-faint` para `#968ba8` (`T-103`) |
| Metadado `--color-faint` sobre `ink-3` | `#8a7f9b` | `#241b31` | **4,07 : 1** | **Reprovado (< 4,5:1)** | Resolvido com `--color-faint: #968ba8` (`≥ 4,65:1`) + reestilização de `AuthDialog` (`T-105`) |
| Número `.fig-n` na figurinha `00 OMNIS` | `#120d1a` | `~#241b31` (`rgb(18 13 26 / 0.88)`) | **1,19 : 1** | **FALHA CRÍTICA** | Pílula contrastante obrigatória em `.fig-n` + remoção do fundo escuro sobre foil (`T-101` / `T-104`) |

---

### 1.3 Ledger Priorizado de Defeitos Confirmados (`BUG-01` a `BUG-12`)

| Código | Severidade | Localização Exata | Problema Observado | Tarefa de Correção |
|---|---|---|---|---|
| `BUG-01` | **Alta** | `src/pages/Home.tsx:181-182` · `src/components/home/home.css:139` · `album.css:68` | Figurinha `00 OMNIS` cobre o `<Foil>` com retângulo escuro opaco (`.fin-logo`) e deixa o número `00` com contraste `1,19:1`. | `T-101` + `T-104` |
| `BUG-02` | **Alta** | `src/components/layout/layout.css:93-112` · `Shell.tsx:129` | Em `320×568`, `MobileMenu` corta o botão `ENTRAR NO DISCORD` à direita com scroll horizontal; além disso `z-index` da gaveta fica abaixo do `Ticker`. | `T-101` |
| `BUG-03` | **Alta** | `src/components/debate/Duel.tsx:117-132` · `src/pages/Debates.tsx:22-25` | Navegar direto para `/debates?d=biblia-adulterada` abre `DebateDialog`, mas pressionar `Escape` sem clique prévio não sincroniza o fechamento da URL `?d=`. | `T-101` |
| `BUG-04` | **Média** | `src/components/debate/debate.css:32-39` | `.ent-grid` exibe bloco cinza vazio sempre que a contagem de itens não fecha a linha (`1440px` e `768px` em `/debates`; `1024px` na Home). | `T-101` |
| `BUG-05` | **Média** | `src/components/debate/debate.css:2-7` · `layout.css:41-49` | Links `.hit` de linha única medem `23px` de altura no mobile (`< 24px` WCAG 2.5.8); botões de ícone do header medem `40×40px` (`< 44×44px` touch ideal). | `T-101` |
| `BUG-06` | **Média** | `src/pages/Home.tsx:40,126` · `Figurinha.tsx:76-87` | Odômetro `Roll` de membros renderiza `0.000` visível antes do `IntersectionObserver` disparar (`threshold: 0.4`), podendo exibir dado falso em captura/scroll rápido. | `T-101` |
| `BUG-07` | **Média** | `src/pages/Home.tsx:203` · `Figurinha.tsx:90-99` | Vídeo `valorant_background_omnis.mp4` (`6,51 MB`) é baixado na Home dentro de uma figurinha pequena e gera `net::ERR_ABORTED` ao sair da tela. | `T-104` |
| `BUG-08` | **Média** | `src/components/auth/AuthDialog.tsx` · `auth.css` | Modal `Conta OMNIS` permanece no estilo escuro SaaS antigo (`border-radius: 28px`, fundo `#241b31`), destoando do álbum. | `T-105` |
| `BUG-09` | **Média** | `src/pages/Home.tsx:74,142,160` | Perda da `Instrument Serif` em `think. play. debate.` e excesso de paredes chapadas `100vw` violeta + ciano consecutivas. | `T-103` + `T-104` |
| `BUG-10` | **Baixa** | `src/components/album/album.css:215-220` | Legenda `.toy-hint` (`"ARRASTE E DESCOLE"`) sobrepõe a base da figurinha `OMNIS` no `StickerToy`. | `T-103` |
| `BUG-11` | **Baixa** | `public/robots.txt` (inexistente) · `index.html:6,19` | Falta de `public/robots.txt` faz Cloudflare Pages/Vite devolverem HTML/vazio em `/robots.txt` (Lighthouse SEO cai para 80); `index.html` ainda declara `#0d0d0d`. | `T-101` |
| `BUG-12` | **Alta (Escopo)** | `src/pages/{Comunidade,Esports,Curtos,Calls,Perfil}.tsx` | As 7 rotas públicas da Fase 2 ainda renderizam o placeholder provisório `<Pending />`. | `T-106` a `T-111` |

---

## PARTE 2 — Protocolo Objetivo de Validação para Neon e Hydrogen

Nenhuma tarefa (`T-101`…`T-114`) pode ser marcada como `review` ou `done` sem cumprir **integralmente** os gates aplicáveis abaixo.

### 2.1 Gate 1 — Integridade Estática e Build (Obrigatório em Todo PR)
Executar na worktree da tarefa (PowerShell 5.1 usando `.cmd`):
```powershell
pnpm.cmd lint
pnpm.cmd build
```
- **Critério de aprovação**: código de saída `0` em ambos; zero warnings de TypeScript; nenhum chunk JS síncrono da rota inicial acima de `110 kB` gzip.

### 2.2 Gate 2 — Matriz de Viewports no Navegador (Subagente `browser`)
Toda alteração visual deve ser inspecionada no navegador ao vivo (`http://localhost:5173`) nas **5 larguras canônicas**:

| Viewport | Dimensão | O que Verificar Obrigatoriamente |
|---|---|---|
| **Desktop amplo** | `1440 × 900` | Ponto focal único por dobra, lombada central alinhada nos spreads, zero áreas vazias acidentais, hover states funcionando. |
| **Laptop / Tablet paisagem** | `1024 × 768` | Recomposição de `12 → 8` colunas, `.ent-grid` sem células cinzas órfãs, header sem colisão de links. |
| **Tablet retrato** | `768 × 1024` | Empilhamento limpo de sidebars (Calendário de `/debates`, Perfil de Xadrez), alvos de toque confortáveis. |
| **Mobile padrão** | `390 × 844` | Marca OMNIS + ação primária (`Entrar no Discord`) visíveis na 1ª tela sem scroll; `MobileMenu` abre/fecha sem artefatos; inputs `≥ 16px`. |
| **Mobile estreito (WCAG 1.4.10)** | `320 × 568` | `document.documentElement.scrollWidth <= window.innerWidth` em todas as rotas **e** dentro do `MobileMenu` e modais abertos; nenhuma palavra quebrada de forma ilegível. |

Script rápido de aferição objetiva para o subagente `browser` executar em cada rota/viewport:
```js
(() => {
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  const h1s = [...document.querySelectorAll('main h1')].map(el => el.textContent.trim());
  const tinyTargets = [...document.querySelectorAll('a, button, input, [role="tab"]')].filter(el => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && (r.width < 24 || r.height < 24);
  }).map(el => ({ tag: el.tagName, text: el.innerText.slice(0, 25), w: Math.round(el.getBoundingClientRect().width), h: Math.round(el.getBoundingClientRect().height) }));
  return { width: window.innerWidth, overflow, h1Count: h1s.length, h1s, tinyTargetsCount: tinyTargets.length, tinyTargets };
})();
```
- **Critério de aprovação**: `overflow === false`, `h1Count === 1`, `tinyTargetsCount === 0`, zero erros no console e zero requisições abortadas (`ERR_ABORTED`) ou `404`.

### 2.3 Gate 3 — Acessibilidade WCAG 2.2 AA Automatizada e Manual
1. **Automatizada via `@axe-core/cli`**:
   ```powershell
   axe.cmd http://localhost:5173/ http://localhost:5173/comunidade http://localhost:5173/debates http://localhost:5173/esports http://localhost:5173/esports/xadrez http://localhost:5173/esports/valorant http://localhost:5173/curtos/c-01 http://localhost:5173/calls http://localhost:5173/u/socratico --exit
   ```
   - **Critério**: `0 violations`.
2. **Passe manual de teclado (obrigatório)**:
   - `Tab` inicial revela o `Skip link` ("Pular para o conteúdo") acima do header fixo.
   - Em toda `role="tablist"` (`AuthDialog`, `/esports/xadrez`, `/u/:handle`), `ArrowRight` / `ArrowLeft` / `Home` / `End` alternam abas com foco visível.
   - Em todo `<dialog>` (`AuthDialog`, `DebateDialog`, compartilhamento/comentários de `/curtos`), `Escape` fecha o modal (inclusive quando aberto via URL `?d=...`) e devolve o foco ao elemento acionador.
3. **Zoom `200%` e `prefers-reduced-motion: reduce`**:
   - Com `prefers-reduced-motion: reduce` emulado: nenhum vídeo toca sozinho, `StickerToy` exibe SVG estático (`0` contextos WebGL), `Ticker` fica estático com scroll horizontal manual suave, e nenhum elemento fica preso em `opacity: 0`.

### 2.4 Gate 4 — Stress Test Adversarial (`Break-UI` em `T-113`)
Visitar cada rota em dev com:
- `?data=worst`: verificar ausência de overflow horizontal, esmagamento de figurinha (`flex-shrink: 0` preservado), sobreposição de badges ou quebra de pluralização.
- `?data=empty`: confirmar que todo estado vazio exibe orientação útil na voz da OMNIS + próxima ação clara (jamais tela em branco).
- `?data=one`: confirmar gramática singular correta (`1 debate`, `1 membro online`, `1 comentário`) e alinhamento de grade com 1 único item.

### 2.5 Gate 5 — Lighthouse & Validação Pós-Deploy Cloudflare Pages (`T-113` / `T-114`)
```powershell
lighthouse.cmd http://localhost:4173/ --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=./.lighthouse-home.json --chrome-flags="--headless=new"
```
Metas mínimas obrigatórias (em `vite preview` / Cloudflare Pages `*.pages.dev`):
- **Accessibility**: `100`
- **Best Practices**: `100`
- **Performance**: `≥ 92` (mobile) / `≥ 98` (desktop)
- **SEO**: `≥ 90` *(nota: `noindex` intencional é esperado por ser demo privada, mas `robots.txt` deve ser sintaticamente válido — zero erro de parse)*
- **Smoke test em produção (`https://omnis-redesign.pages.dev`)**: testar reload direto (`F5`) em `/debates?d=aborto`, `/esports/xadrez`, `/curtos/c-01` e `/u/socratico` para confirmar funcionamento de `_redirects`, `_headers` e `robots.txt`.
