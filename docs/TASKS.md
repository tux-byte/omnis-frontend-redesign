# TASKS — Backlog Mestre & Divisão de Execução

Status: `todo` · `doing` · `review` · `done` · `superseded`.
Agentes ativos: `Antigravity/Carbon` (Arquitetura/Direção) · `Antigravity/Neon` (Execução Criativa/Motion/Showpieces) · `Antigravity/Hydrogen` (Hardening/Dados/Páginas Estruturadas/QA/Deploy) · `Claude Code` · `Codex`.

> **Fonte normativa de implementação:** toda execução a partir de agora segue **`docs/EXECUTION-PLAN.md` (`T-101` a `T-114`)**. A tabela histórica original (`T-001` a `T-035`) é preservada abaixo para rastreabilidade completa.

---

## Plano de Execução Ativo — Ondas 1 a 4 (`docs/EXECUTION-PLAN.md`)

### Onda 1 — Fundação, Dados & Primitivos de Luxo
| ID | Tarefa | Executor Recomendado | Substitui / Cobre | Dependências | Status |
|---|---|---|---|---|---|
| `T-101` | Hardening de fundação: `.ent-grid` sem sobra cinza, `MobileMenu` `320px`, `Escape` em deep link `?d=`, alvos `≥24px`, `Roll` imediato, pílula `.fig-n` e `public/robots.txt` | **Hydrogen** | Fixes de `T-013`, `T-014`, `T-016` | — | `todo` |
| `T-102` | Expansão tipada de `src/data/`: contratos Fase 2, mocks rotulados (`Xadrez`, `Curtos`, `Perfis`), vagas `Valorant`, índice `searchAgora` e fixtures `Break-UI` (`?data=worst`) | **Hydrogen** | Expansão de `T-011`, base `T-035` | — | `todo` |
| `T-103` | Primitivos "Edição de Luxo": tokens editoriais, grão couché, `<AlbumFolio />`, física 3D especular `CollectorCard3D`, `<EngravedPlate />`, ajuste `.toy-hint` e motor Web Audio `sound.ts` | **Neon** | Evolução `D-009` / `D-015` | `T-101` | `todo` |

### Onda 2 — Shell Global, Home Cinematográfica, Debates Flip & Comunidade
| ID | Tarefa | Executor Recomendado | Substitui / Cobre | Dependências | Status |
|---|---|---|---|---|---|
| `T-104` | Elevação SOTD de `/` e `/debates`: Hero `SplitText` + `DrawSVG` Coruja, lombada central, equilíbrio 85/15, `00 OMNIS` foil real, vídeo Valorant seguro (`D-010`), `BoosterPack` rasgável (`Draggable`) e verso `DebateDialog` | **Neon** | Polimento `T-014`, `T-015`, `T-016` | `T-103` | `todo` |
| `T-105` | Shell High-Ticket: reestilização `AuthDialog` ("Passaporte OMNIS" em `paper`), `CommandPalette` (`Ctrl+K`), `CollectionTracker` (`0/6`), `<SoundToggle />` e página `404` | **Hydrogen** | `T-025` + `D-013` / `D-015` | `T-102`, `T-103` | `todo` |
| `T-106` | Página `/comunidade`: prefácio editorial com `Instrument Serif`, citação socrática, `<AgoraPresenceRing />` interativo (membros + estado vazio) e catálogo das 6 Frentes | **Hydrogen** | `T-020` | `T-102`, `T-103` | `todo` |

### Onda 3 — Showpieces Interativos (Esports, Curtos, Calls & Perfis)
| ID | Tarefa | Executor Recomendado | Substitui / Cobre | Dependências | Status |
|---|---|---|---|---|---|
| `T-107` | Separação de rotas Esports + Hub `/esports` + Clube `/esports/xadrez` (3 abas WAI-ARIA `Flip`, filtros de ritmo/histórico + tabuleiro interativo "Mate da Madrugada") | **Neon** | Parte 1 de `T-021` | `T-104`, `T-105` | `todo` |
| `T-108` | Showpiece `/esports/valorant`: Dossiê Tático Edição Ouro (`--plate-gold`), vídeo hero otimizado, Radar 5v5 SVG interativo, 6 cromos de vagas e simulador de tryout | **Neon** | Parte 2 de `T-021` | `T-107`, `T-105` | `todo` |
| `T-109` | Página `/curtos` e `/curtos/:id`: visor óptico lenticular `9:16`, swipe/teclado, explosão `Φ` ao curtir, gaveta de comentários e seletor de stickers OMNIS | **Neon** | `T-022` | `T-102`, `T-104`, `T-105` | `todo` |
| `T-110` | Página `/calls` e `/calls/:room`: consoles `Debate Stage` e `Ao vivo` com equalizador GPU 24 barras, simulador executivo "Palco Ao Vivo", redirect condicional e 4 salas da comunidade | **Hydrogen** | `T-023` | `T-102`, `T-105` | `todo` |
| `T-111` | Página `/u/:handle`: ficha pública de colecionador com `Figurinha` 3D, presença, gate de mensagem e 4 abas (`Tudo`, `Textos`, `Fotos`, `Vídeos`) | **Hydrogen** | `T-024` | `T-102`, `T-105` | `todo` |

### Onda 4 — Coreografia Final, Validação Adversarial & Deploy
| ID | Tarefa | Executor Recomendado | Substitui / Cobre | Dependências | Status |
|---|---|---|---|---|---|
| `T-112` | Revisão global de motion (`review-animations`), `view-transition-name` persistente no header, `ScrollTrigger.refresh()` pós-fontes e limpeza de código órfão | **Neon** | `T-032` (motion) | `T-108`..`T-111` | `todo` |
| `T-113` | `DevDataSwitcher` (`?data=worst|empty|one`), bateria `axe.cmd` + `lighthouse.cmd` em todas as rotas, `docs/INTEGRATION.md` e `docs/compare/BEFORE-AFTER.md` | **Hydrogen** | `T-030`, `T-031`, `T-033`, `T-034`, `T-035` | `T-112` | `todo` |
| `T-114` | Hardening final de CSP em `public/_headers`, build limpo de produção e deploy da demonstração no Cloudflare Pages (`omnis-redesign.pages.dev`) | **Hydrogen** | `T-017` | `T-113` | `todo` |

---

## Histórico Original de Backlog (Preservado — Claude Code)

### Fase 0 — Fundação
| # | Tarefa | Dono | Status |
|---|---|---|---|
| T-001 | Repo, protocolo, docs compartilhados | Claude Code | `done` |
| T-002 | Auditoria completa (`docs/AUDIT.md`) | Claude Code | `done` |
| T-003 | Extração e inventário de assets (`docs/ASSETS.md`) | Claude Code | `done` |
| T-004 | Direção artística + tokens (`docs/DESIGN-SYSTEM.md`) | Claude Code / Antigravity/Carbon | `done` *(atualizado p/ v2)* |
| T-005 | Arquitetura (`docs/ARCHITECTURE.md`) | Claude Code / Antigravity/Carbon | `done` *(atualizado p/ v2)* |
| T-006 | Revisão crítica da direção e arquitetura (`docs/VALIDATION.md` + `EXECUTION-PLAN.md`) | Antigravity/Carbon | `done` |

### Fase 1 — Núcleo (PR #3 `claude/foundation` → refinado em `T-101`…`T-104`)
| # | Tarefa | Dono | Status |
|---|---|---|---|
| T-010 | Scaffold Vite/React/TS/Tailwind, tokens, base CSS, fontes, lint | Claude Code | `review` (PR #3) |
| T-011 | Camada de dados (`DataSource`, snapshot de debates, mocks) | Claude Code | `review` → expandido em `T-102` |
| T-012 | Marca em SVG: `PhiMark`, `Wordmark`, `Owl` | Claude Code | `review` (PR #3) |
| T-013 | Shell: Header, MobileMenu, Ticker, Footer, skip link, transições | Claude Code | `review` → fixes em `T-101` / `T-105` |
| T-014 | Home ("Álbum de figurinhas") | Claude Code | `review` → elevação em `T-104` |
| T-015 | Fluxo de ingresso no Discord (`DiscordCTA`, `Slot 000`) | Claude Code | `review` (PR #3) |
| T-016 | `/debates`: duelo, calendário, filtros/busca, diálogo, relógio BRT | Claude Code | `review` → fixes em `T-101` / `T-104` |
| T-017 | Deploy Cloudflare Pages + `_redirects`/`_headers` | Hydrogen (`T-114`) | `superseded` por `T-114` |

### Fase 2 & Fase 3 — Mapeadas para `T-105`…`T-114`
`T-020` → `T-106` · `T-021` → `T-107` + `T-108` · `T-022` → `T-109` · `T-023` → `T-110` · `T-024` → `T-111` · `T-025` → `T-105` · `T-030..T-035` → `T-112` + `T-113`.
