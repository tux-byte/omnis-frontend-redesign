# ASSETS — inventário de recursos originais

Capturados por **Claude Code** em 2026-12-06 de `https://omnis.gg` (arquivos públicos servidos pelo site).
Originais preservados em `public/assets/original/` — **não editar**. Versões otimizadas/derivadas vão em `public/assets/brand/` ou `src/assets/`.

**Autorização de uso**: todos os itens são propriedade da OMNIS (ou de terceiros indicados) e são usados **somente** nesta demonstração privada apresentada aos responsáveis pela comunidade. Uso público fora da demo exige autorização expressa da OMNIS. Status: `pendente de confirmação pela OMNIS`.

## Derivados (`public/assets/brand/` e `src/components/brand/`) — Claude Code
| Arquivo | Base | Observação |
|---|---|---|
| `omnis-logo.svg` (3,1 kB) | `embed_omnis.png` 1609 px, traçado com potrace | Letras e ® traçados; anel e eixo reconstruídos por geometria medida; gradiente oficial de 8 stops |
| `phi.svg` | idem | Só a marca Φ (favicon/ícone) |
| `Owl` em `Brand.tsx` | quadros da animação de `omnis-logo-v2.webp` | **Redesenho-homenagem**, não é o vetor oficial — substituir quando a OMNIS fornecer o arquivo |

## branding/
| Arquivo | Origem | Formato | Finalidade | Observação |
|---|---|---|---|---|
| `omnis-logo-v2.webp` | `/assets/omnis-logo-v2.webp` | WebP animado 294×104, 288 frames, 14,1 s, 1,32 MB | Logo do header | Contém a sequência Φ → wordmark → coruja. Referência de motion; substituir por SVG animado no redesign |
| `icon_omnis.svg` | `/assets/img/icon_omnis.svg` | SVG | Avatar padrão | Tem o gradiente oficial completo (8 stops) |
| `omnis-mark.png` | `/assets/img/omnis-mark.png` | PNG 101×96 | Marca Φ (espiral de criadores) | Vetorizar |
| `embed_omnis.png` | `/embed_omnis.png` | PNG 1609×853 | Open Graph | Wordmark com ® |

## icons/
| Arquivo | Origem | Formato |
|---|---|---|
| `favicon.ico` | `/favicon.ico` | ICO (4 tamanhos) |
| `icon1.png` … `icon4.png` | `/icon{1..4}.png` | PNG 48, 96, 192, 512 |
| `apple-icon.png` | `/apple-icon.png` | PNG 180 |

## videos/
| Arquivo | Origem | Formato | Finalidade |
|---|---|---|---|
| `omni.mp4` + `omni_poster.jpg` | `/assets/video/` | MP4 440×440, 141 kB | Orb Φ animado (rodapé) |
| `valorant_background_omnis.mp4` + poster | `/assets/video/` | MP4, 6,5 MB; poster 1600×900 | Fundo de /esports/valorant |

## images/
| Arquivo | Origem | Finalidade | Direitos de terceiros |
|---|---|---|---|
| `xadrez.jpg` | `/assets/img/xadrez.jpg` | Card do xadrez | — |
| `valorant.jpg` | `/assets/img/valorant.jpg` | Card Valorant | Marca Riot Games |
| `counter-strike.jpg` | `/assets/img/counter-strike.jpg` | Card CS | Marca Valve |
| `brawl-stars.jpg` | `/assets/img/brawl-stars.jpg` | Card Brawl Stars | Marca Supercell |
| `chess-torneios-king.jpg`, `chess-rankings-banner.jpg` | `/assets/img/chess/` | Banners do clube de xadrez | — |
| `creator-c1.jpg`, `creator-c3.jpg` | `/assets/creators/` | Fotos de criadores de conteúdo | Imagem de pessoas reais — usar apenas onde o original usa |

## fonts/
Arquivos `.woff2` servidos pelo Next (subsets de **Bricolage Grotesque** e **Instrument Serif**, ambas SIL OFL 1.1).
No projeto usamos os pacotes oficiais `@fontsource-variable/bricolage-grotesque` e `@fontsource/instrument-serif` (mesma família, licença OFL); os arquivos aqui ficam só como referência.

## gifs/
Nenhum `.gif` encontrado no site. Os "GIFs" da marca são o **WebP animado do logo** e o **MP4 do orb** (acima). Frames-chave extraídos para estudo em `docs/audit/`.

## Não coletado (intencional)
- Conteúdo de usuários (Supabase Storage `avatars/`, `banners/`, `posts/`, imgur): privacidade/UGC.
- CSS/JS compilado do site: não é necessário; tokens foram documentados em `docs/AUDIT.md`.
