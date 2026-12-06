# AUDIT — omnis.gg (estado em 2026-12-06)

Autor: **Claude Code** · Método: Chrome DevTools MCP no Chrome local (DOM, CSS, Network, Lighthouse, performance trace), viewport 1905×855 e 390×844.
Screenshots: `docs/audit/screens/`. Nada aqui é suposição: o que não foi verificado está marcado como *não verificado*.

## 1. Posicionamento verificado
- Tagline / eyebrow: **"digital culture brand"**; H1 **"think. play. debate."** (com *debate.* em serif itálico com gradiente).
- Meta description: "OMNIS é uma das maiores comunidades de debate digital da América Latina".
- Comunidade: "A OMNIS é uma marca de cultura digital que reúne debates, filosofia, esports, competição, comunidade e lifestyle."
- Origem (texto do site): fundada para criar um espaço de filosofia e pensamento crítico que dialogasse com jovens; expandiu para ecossistema com discussões culturais, produção de conteúdo, equipes competitivas, torneios e linha própria de vestuário/produtos.
- Número exibido em /comunidade: **2.945 membros** (dado vivo do site, não usar como fixo — buscar via adapter).
- Frequência: debates ao vivo **semanais**, domingo 20:00 BRT (agenda real mostra também sábado).
- Contato público no rodapé: support@omnis.gg, telefone. Redes: Discord `discord.gg/filosofia`, Instagram `@omnisgg`, TikTok `@omnisgg`, X `@OMNISbr`.

## 2. Mapa do site (sitemap.xml + navegação)
| Rota | Função | Estado público |
|---|---|---|
| `/` | Home: hero, Debate Stage (status), próximos debates, criadores ("nos vídeos"), palavra-carrossel pinada no scroll, rodapé com orb em vídeo | completo |
| `/comunidade` | O que é a OMNIS, origem, nº de membros, "Quem está online" (presença), frentes de atuação, CTA Discord | completo |
| `/debates` | Calendário mensal (grid), relógio BRT ao vivo, stats (agendados/concluídos), linha do tempo com filtro (Próximos/Concluídos/Todos) + busca, diálogo de detalhe do debate | completo |
| `/esports` | Hub de modalidades: Xadrez (ao vivo), Valorant (inscrições), Counter-Strike e Brawl Stars (manutenção) + gate "modo visualização" | completo |
| `/esports/xadrez` | Clube de Xadrez: abas Torneios/Rankings/Histórico, perfil do jogador (integração Chess.com), filtros de ritmo | estados vazios |
| `/esports/valorant` | Line-up em formação: 6 vagas (Duelista, Iniciador, Controlador, Sentinela, Flex, Reserva), Tier 3, vídeo de fundo | gate de login |
| `/curtos` → `/curtos/:id` | Feed vertical de vídeos curtos (UGC) com curtidas, comentários (com GIFs Klipy), envio por DM, som | público p/ ver |
| `/calls` | Palcos (Debate Stage, Ao vivo) + 4 chamadas da comunidade (WebRTC via LiveKit) | logado p/ falar |
| `/calls/debate-stage` | Palco; fechado → redireciona a `/calls` | condicional |
| `/u/:handle` | Perfil público: banner, avatar, presença, mensagem, abas Tudo/Textos/Fotos/Vídeos | público |
| `/privacy-policy`, `/terms-of-service` | Legais | público |
| `/mensagens`, `/configuracoes`, `/redefinir-senha`, `/verificar-email`, `/admin`, `/staff` | Área logada / staff (robots disallow) | não auditado (requer conta) |
| 404 | "Página não encontrada" com shell completo | ok |

Diálogos globais: **Conta OMNIS** (Entrar / Criar conta; e-mail ou @usuário + senha; "Esqueci minha senha"; **"Continuar com Discord"** OAuth), gate de login, toasts, comentários, curtidas, compartilhar.
Header: HOME · COMUNIDADE · DEBATES · ESPORTS · CURTOS | logo central | CALLS | avatar. Ticker marquee abaixo do header com próximo debate + bordões ("VEM PRA OMNIS", "CHANGE MY MIND", "NÃO LARPA", "MENTE ABERTA", "XADREZ DE MADRUGADA"…). "Shop" aparece desabilitado.

## 3. Tecnologia verificada
- **Next.js (App Router, RSC, Turbopack build)**, React; hospedado na **Vercel** (`Server: Vercel`, região gru1).
- **Supabase**: auth, Postgres (RPC `calls_list_rooms`), Storage (`avatars`, `banners`, `posts`), Realtime (wss).
- **LiveKit Cloud** para chamadas de voz.
- **Klipy** para busca de GIFs nos comentários.
- Vercel Web Analytics + Speed Insights (scripts proxied em paths hash).
- CSP rígida: `default-src 'self'`; media/connect liberados só para Supabase e LiveKit; `frame-ancestors 'none'`.
- CSS próprio (sem Tailwind), classes curtas + CSS Modules em partes (`PWkkzq_*`), uso moderno de `<dialog>`, `popover`, `@starting-style`, `closedby`.

## 4. Identidade visual
### Marca
- **Símbolo Φ**: anel branco atravessado por um "I" serifado vertical em gradiente violeta→ciano. Leitura dupla: O de OMNIS + **Φ (phi → philosophia)**.
- **Logo animado** (`omnis-logo-v2.webp`, WebP animado 294×104, 288 frames, loop 14,1 s, **1,3 MB**): Φ sozinho → letras M-N-I-S entram com varredura de gradiente → wordmark completo com ® → o "I" gira e revela, dentro do anel, uma **coruja** (barn owl, traço em gradiente) → o "I" volta → wordmark sai.
- **Coruja = coruja de Minerva** (símbolo da filosofia; Hegel). Ativo de marca latente, pouco explorado no site.
- `omni.mp4` (440×440): orb animado do Φ usado no rodapé.
- Avatar padrão `icon_omnis.svg`: silhueta em gradiente dentro do anel.
### Paleta (CSS custom properties reais)
| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#0d0d0d` | fundo |
| `--fg` | `#f2f2f2` | texto |
| `--mut` | `#9a9a9a` | texto secundário |
| `--line` | `#262626` | divisores |
| `--card` / `--card2` | `#161616` / `#1c1c1c` | superfícies |
| `--a` | `#b455ff` | violeta |
| `--b` | `#35e0ff` | ciano |
| `--grad` | `linear-gradient(180deg,#b455ff,#35e0ff)` | assinatura |
Gradiente do SVG da marca é mais rico: `#da4bfc → #cb7cfd → #a5c3fe → #85e9fd → #9ae5de → #60e3e2 → #00e2e9 → #00e0f7`.
### Tipografia
- **Bricolage Grotesque** (variável 200–800) — display e UI. H1 a 170 px, peso 800, tracking −0,04 em.
- **Instrument Serif** itálico — ênfases (`<em>`): "debate.", "nos vídeos.", "OMNIS".
- Wordmark em geométrica bold própria (não é fonte web).
Ambas são Google Fonts (OFL).
### Motion existente
Marquee do ticker (40 s), marquee do Debate Stage (36 s), equalizador do palco, relógio BRT com dígitos animados, espiral de criadores, palavras empilhadas pinadas no scroll (DEBATE→GAMING→FILOSOFIA→ECONOMIA→POLÍTICA→CULTURA DIGITAL→VÍDEO, ~5,5 k px de scroll), `@starting-style` em diálogos. Respeita `prefers-reduced-motion` na maioria das animações.

## 5. Qualidade medida
- **Lighthouse mobile**: Acessibilidade 90 · Best Practices 100 · SEO 100.
  - Falhas: contraste (palavras do carrossel a 1,51:1), ordem de headings (h3 "Debate Stage" sem h2), alvo de toque pequeno na espiral de criadores.
- **Trace desktop (sem throttling)**: LCP 437 ms, CLS 0,01. Insights: 1,3 MB desperdiçados em imagens (logo animado de 1,3 MB no header; `omnis-mark.png` repetido 24×), DOM grande, cache curto.
- Pontos positivos: skip link, landmarks, `aria-live`, `<dialog>` nativo, `visually-hidden`, labels nos inputs, reduced-motion.

## 6. Diagnóstico de design (oportunidades)
1. **Hero sem atmosfera**: tipografia forte, mas fundo vazio; a marca (Φ, coruja, gradiente) não participa do hero. Sem narrativa.
2. **Discord não é protagonista**: o CTA principal da home é "programação de debates"; "Entrar no Discord" só aparece em /comunidade e /debates. Ingresso precisa virar o eixo.
3. **Seção de palavras pinada** consome ~5,5 k px com conteúdo único e baixo contraste; área preta vazia longa (visível no full-page).
4. **Filosofia sub-representada**: identidade parece gamer/streamer; nada de pensadores, perguntas, citações, método socrático — apesar do Discord `/filosofia` e da coruja de Minerva.
5. **Hierarquia de debates**: lista densa de pílulas; o confronto (A × B) poderia ser o drama visual central.
6. **Performance de marca**: logo de 1,3 MB → substituir por SVG/Lottie/CSS animado (<20 kB).
7. **Mobile**: hero e lista funcionam, mas o carrossel pinado vira faixa vazia longa; ticker cortado.
8. **Estados vazios** genéricos ("Nenhum torneio ativo", "Ninguém online agora") — oportunidade de voz de marca.

## 7. Restrições para o redesign
- Preservar funcionalidades: navegação, agenda/calendário/filtro/busca/detalhe, status do palco, criadores, presença online, esports (hub, xadrez, valorant), curtos (feed, like, comentários, GIFs, share), calls, perfis, conta (login/cadastro/Discord OAuth), legais, 404.
- Demo **não** autentica nem chama Supabase/LiveKit de produção. Usar adapters com fontes `mock` (rotuladas) e `snapshot` (dados públicos com data de captura).
- Conteúdo UGC (curtos, perfis, avatares) **não** é baixado nem reproduzido; mocks neutros no lugar.
