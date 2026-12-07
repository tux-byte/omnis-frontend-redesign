# ASSETS — Inventário e Proveniência de Recursos

Capturados inicialmente por **Claude Code** em `2026-12-06` de `https://omnis.gg` (arquivos públicos servidos pelo site) e auditados/atualizados por **Antigravity/Carbon** em `2026-12-06`.

- Originais preservados em `public/assets/original/` — **imutáveis (proibido editar, recomprimir ou sobrescrever)**.
- Versões vetoriais otimizadas e derivadas residem em `public/assets/brand/`, `public/assets/derived/` e `src/components/brand/`.

**Autorização de uso**: todos os ativos de marca e mídia originais são propriedade da **OMNIS** (ou de terceiros titulares das respectivas franquias de jogos indicadas abaixo) e são utilizados **exclusivamente** nesta demonstração privada de redesign apresentada aos responsáveis pela comunidade. Uso público fora da demonstração exige autorização expressa da OMNIS. Status: `pendente de confirmação pela OMNIS`.

---

## 1. Derivados Vetoriais de Marca (`public/assets/brand/`, `public/assets/derived/`, `src/components/brand/`)

| Arquivo | Autor | Base Original | Observação e Regra de Uso |
|---|---|---|---|
| `public/assets/brand/omnis-logo.svg` (3,1 kB) | Claude Code | `embed_omnis.png` (1609 px), traçado com potrace | Letras e ® traçados; anel e eixo reconstruídos por geometria exata; gradiente oficial de 8 stops (`#da4bfc → #00e0f7`). |
| `public/assets/brand/phi.svg` | Claude Code | idem | Símbolo Φ isolado (usado como favicon vetorial e selo). |
| `PhiMark`, `Wordmark`, `Owl` em `src/components/brand/Brand.tsx` | Claude Code | `embed_omnis.png` + quadros de `omnis-logo-v2.webp` | `Owl` (coruja de Minerva) é **redesenho-homenagem** vetorial para a demo — substituir pelo SVG oficial quando fornecido pela OMNIS. Deve ser usado diretamente sobre `<Foil>` na figurinha `00 OMNIS` (`T-104`) sem caixa preta opaca por cima. |
| `public/assets/derived/figurinha-omnis.svg` (4,2 kB) | Claude Code | `PhiMark` + `Owl` + `Wordmark` em moldura 3:4 | Cromo derivado usado como textura do adesivo interativo `StickerToy` (`StickerPeel` WebGL2) e como fallback estático sob `prefers-reduced-motion`. |

---

## 2. Código de Terceiros Adaptado / Vendorizado (`src/components/album/`)

| Componente no Projeto | Origem / Autor Original | Licença / Referência | Adaptações Realizadas |
|---|---|---|---|
| `src/components/album/Foil.tsx` + estilos `.foil*` em `album.css` | **"Iridescent Foil"** por `dqnamo` no 21st.dev (`https://21st.dev/@dqnamo/components/iridescent-foil`) | Componente público de registro 21st.dev | Re-tingido para o gradiente oficial de 8 stops da OMNIS; listeners `pointermove`/`scroll` acoplados apenas enquanto visível via `IntersectionObserver`; congelado sob `prefers-reduced-motion`. |
| `src/components/album/vendor/StickerPeel.tsx` + `StickerPeel.css` | **React Bits — "Sticker Peel"** (`https://reactbits.dev`) | MIT / Open Source React Bits | Vendorizado com shader WebGL2 holo (`finish="holo"`), carregado via `React.lazy` somente após montagem quando WebGL2 está disponível e `prefers-reduced-motion` é falso. |
| `Roll` em `src/components/album/Figurinha.tsx` | Inspirado em **React Bits — "Counter"** | Implementação autoral enxuta em React + CSS | Colunas numéricas `0–9` puramente visuais (`aria-hidden="true"`) acompanhadas de texto acessível para leitores de tela. |

---

## 3. Ativos Originais Capturados (`public/assets/original/`)

### `branding/`
| Arquivo | Origem em `omnis.gg` | Formato e Peso | Papel no Redesign (`D-009` / `D-010`) |
|---|---|---|---|
| `omnis-logo-v2.webp` | `/assets/omnis-logo-v2.webp` | WebP animado 294×104, 288 frames, 14,1 s, **1,32 MB** | **Proibido no header** (substituído por `Wordmark` SVG de 3 kB). Permitido apenas `loading="lazy"` como easter-egg/detalhe opcional ou referência de animação; na figurinha `00 OMNIS` da Home, preferir composição vetorial nítida sobre `<Foil>` (`T-104`) para não cobrir o foil nem carregar 1,32 MB sem necessidade. |
| `icon_omnis.svg` | `/assets/img/icon_omnis.svg` | SVG | Avatar institucional padrão; referência primária dos 8 stops do gradiente oficial. |
| `omnis-mark.png` | `/assets/img/omnis-mark.png` | PNG 101×96 | Substituído na UI por `<PhiMark />` vetorial. |
| `embed_omnis.png` | `/embed_omnis.png` | PNG 1609×853 | Imagem Open Graph (`index.html`). |

### `icons/`
| Arquivo | Origem | Formato |
|---|---|---|
| `favicon.ico` | `/favicon.ico` | ICO (4 tamanhos) |
| `icon1.png` … `icon4.png` | `/icon{1..4}.png` | PNG 48, 96, 192, 512 |
| `apple-icon.png` | `/apple-icon.png` | PNG 180×180 |

### `videos/`
| Arquivo | Origem | Formato e Peso | Regra de Uso e Orçamento (`D-010`) |
|---|---|---|---|
| `omni.mp4` + `omni_poster.jpg` | `/assets/video/` | MP4 440×440, **141 kB** + poster 2,8 kB | Figurinha lenticular da frente `Comunidade` na Home e item de demonstração em `/curtos`. Leve; tocar somente visível e pausar sob `prefers-reduced-motion`. |
| `valorant_background_omnis.mp4` + `valorant_background_poster.jpg` | `/assets/video/` | MP4 **6,51 MB** + poster 1600×900 (34 kB) | **Restrição crítica (`D-010`):** na Home (`/`) e no Hub (`/esports`), renderizar **somente o poster `valorant_background_poster.jpg`** por padrão (vídeo sob demanda apenas em hover em desktop `pointer: fine` sem `saveData`). Uso principal reservado ao hero de `/esports/valorant` com `preload="metadata"` e poster imediato. |

### `images/`
| Arquivo | Origem | Finalidade | Direitos e Cuidados |
|---|---|---|---|
| `xadrez.jpg` (73,5 kB) | `/assets/img/xadrez.jpg` | Figurinha e hub de Xadrez | — |
| `valorant.jpg` (13,4 kB) | `/assets/img/valorant.jpg` | Card/figurinha alternativa de Valorant | Marca registrada Riot Games |
| `counter-strike.jpg` (6,5 kB) | `/assets/img/counter-strike.jpg` | Referência modal CS (atualmente em manutenção) | Marca registrada Valve |
| `brawl-stars.jpg` (28,1 kB) | `/assets/img/brawl-stars.jpg` | Referência modal Brawl Stars (atualmente em manutenção) | Marca registrada Supercell |
| `chess-torneios-king.jpg` (24,2 kB), `chess-rankings-banner.jpg` (24,2 kB) | `/assets/img/chess/` | Frente `Competição` e Clube de Xadrez (`/esports/xadrez`) | — |
| `creator-c1.jpg` (16,0 kB), `creator-c3.jpg` (16,7 kB) | `/assets/creators/` | Seção Criadores na Home | **Imagem de pessoas reais:** usar exclusivamente no contexto original de criadores, aplicando moldura editorial/tratamento tonal coeso sem distorcer feições (`T-104`). |

### `fonts/`
Subsets `.woff2` originais de **Bricolage Grotesque** e **Instrument Serif** mantidos apenas como arquivo documental; o bundle utiliza `@fontsource-variable/bricolage-grotesque` e `@fontsource/instrument-serif` (ambas SIL Open Font License 1.1).

---

## 4. Exclusões Intencionais (Privacidade & Ética de Dados)
- **Conteúdo UGC de usuários reais** (`avatars/`, `banners/`, `posts/` do Supabase Storage de `omnis.gg` e handles reais de rankings/presença): **não coletado nem redistribuído**. Todas as telas sociais (`/comunidade` presença, `/esports/xadrez` rankings, `/curtos`, `/calls`, `/u/:handle`) utilizam dados fictícios explícitos (`isMock: true` + `<DemoBadge />`) e arte vetorial/institucional da própria OMNIS.
