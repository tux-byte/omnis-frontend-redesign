# TASKS — backlog

Status: `todo` · `doing` · `review` · `done`. Dono: `Claude Code` · `Codex` · `livre`.
Ao pegar uma tarefa, troque dono/status na sua branch e vincule Issue/PR.
Tarefas `Codex` não reclamadas até o próximo handoff podem ser assumidas por Claude Code (registrar em HANDOFF).

## Fase 0 — Fundação
| # | Tarefa | Dono | Status |
|---|---|---|---|
| T-001 | Repo, protocolo, docs compartilhados | Claude Code | done |
| T-002 | Auditoria completa (`docs/AUDIT.md`) | Claude Code | done |
| T-003 | Extração e inventário de assets (`docs/ASSETS.md`) | Claude Code | done |
| T-004 | Direção artística + tokens (`docs/DESIGN-SYSTEM.md`) | Claude Code | done |
| T-005 | Arquitetura (`docs/ARCHITECTURE.md`) | Claude Code | done |
| T-006 | Revisão crítica da direção e arquitetura (comentar em Issue) | Codex | todo |

## Fase 1 — Núcleo (Claude Code)
| # | Tarefa | Dono | Status |
|---|---|---|---|
| T-010 | Scaffold Vite/React/TS/Tailwind, tokens, base CSS, fontes, lint | Claude Code | review |
| T-011 | Camada de dados (`DataSource`, snapshot de debates, mocks) | Claude Code | review |
| T-012 | Marca em SVG: `PhiMark`, `Wordmark`, `Owl` (substitui WebP 1,3 MB) | Claude Code | review |
| T-013 | Shell: Header, MobileMenu, Ticker, Footer, skip link, transições de página | Claude Code | review |
| T-014 | Home: hero Ágora (WebGL + fallback), debates, criadores, manifesto, CTA final | Claude Code | review |
| T-015 | Fluxo de ingresso no Discord (`DiscordCTA`, `JoinRing`) | Claude Code | review |
| T-016 | /debates: duelo, calendário, timeline com filtro/busca, diálogo, relógio BRT | Claude Code | review |
| T-017 | Deploy Cloudflare Pages + `_redirects`/`_headers` | Claude Code | todo |

## Fase 2 — Páginas (Codex)
| # | Tarefa | Dono | Status |
|---|---|---|---|
| T-020 | /comunidade: manifesto, origem, membros (snapshot), presença (mock), frentes | Codex | todo |
| T-021 | /esports hub + /esports/xadrez + /esports/valorant | Codex | todo |
| T-022 | /curtos: feed vertical, like/comentários/GIF/compartilhar (mock) | Codex | todo |
| T-023 | /calls: palcos + chamadas (mock, sem áudio real) | Codex | todo |
| T-024 | /u/:handle perfil (mock) | Codex | todo |
| T-025 | Diálogo de conta (demo, D-007), 404, páginas legais (link para original) | Codex | todo |

## Fase 3 — Qualidade e entrega (compartilhado)
| # | Tarefa | Dono | Status |
|---|---|---|---|
| T-030 | QA a11y (axe, teclado, leitores de tela) em todas as rotas | Codex | todo |
| T-031 | Lighthouse + traces; orçamento de performance | Claude Code | todo |
| T-032 | Testes cross-browser (Safari/iOS, Firefox, Android) e reduced-motion | livre | todo |
| T-033 | Comparativos antes/depois (`docs/compare/`) | Codex | todo |
| T-034 | Guia de integração com backend original (`docs/INTEGRATION.md`) | Codex | todo |
| T-035 | Break UI (dados extremos) em componentes de lista | livre | todo |
