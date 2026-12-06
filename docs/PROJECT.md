# PROJECT — OMNIS Frontend Redesign

- Site original: https://omnis.gg/
- Discord oficial: https://discord.gg/filosofia
- Repositório: `tux-byte/omnis-frontend-redesign` (privado)
- Demo: Cloudflare Pages (subdomínio `*.pages.dev`, nunca o domínio oficial)

## Contexto
A OMNIS é uma comunidade do Discord dedicada à filosofia, debates, pensamento crítico e discussões intelectuais; promove eventos, conteúdos, atividades sociais e competições. (Detalhes verificados em `docs/AUDIT.md`.)

## Missão
Reconstruir exclusivamente o frontend como demonstração de nível internacional (referência Awwwards), autoral, imersiva, acessível e performática, para apresentar aos responsáveis pela comunidade. A OMNIS deve continuar reconhecível: branding, GIFs e símbolos originais são matéria-prima.

## Prioridade de experiência
O Discord é o centro da comunidade. Ingresso de novos membros = conversão principal.

## Escopo
- Dentro: UI, UX, motion, design system, componentes, camada de integração (adapters) preparada para dados reais, mocks identificados.
- Fora: backend, banco, infraestrutura original, autenticação real, servidor Discord, domínio oficial.
- Preservar todas as funcionalidades existentes nas interfaces equivalentes.

## Entregáveis
1. Frontend completo navegável.
2. Demo online (Cloudflare Pages).
3. Código-fonte organizado.
4. Design system (`docs/DESIGN-SYSTEM.md` + tokens no código).
5. Documentação técnica (`docs/ARCHITECTURE.md`).
6. Comparativos antes/depois (`docs/compare/`).
7. Guia de integração com backend original (`docs/INTEGRATION.md`).

## Qualidade
WCAG 2.2 AA, `prefers-reduced-motion`, Chrome/Safari/Firefox/Edge, iOS e Android, Core Web Vitals bons, mobile testado.
