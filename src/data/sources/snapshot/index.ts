/**
 * Public data published by OMNIS on https://omnis.gg, captured 2026-12-06 by Claude Code.
 * Not invented: titles, sides, stances, topics, moderators and winners are transcribed as published.
 * Replace with the `api` source to go live (docs/INTEGRATION.md).
 */
import type { CommunityInfo, Creator, Debate, Game, Provenance } from '../../types'

const P: Provenance = { source: 'snapshot', capturedAt: '2026-12-06' }

export const debates: Debate[] = [
  {
    id: 'biblia-adulterada', title: 'A Bíblia foi adulterada?', category: 'Teologia & História',
    startsAt: '2026-11-19T20:00:00-03:00', status: 'done',
    sides: [{ name: 'Muhammed' }, { name: 'Alex' }], topics: [],
    moderator: 'Alisson', winner: 'Muhammed', provenance: P,
  },
  {
    id: 'ateismo-teismo', title: 'Ateísmo × Teísmo', category: 'Filosofia da Religião',
    startsAt: '2026-11-20T19:30:00-03:00', status: 'done',
    sides: [{ name: 'Muhammed', stance: 'Teísmo' }, { name: 'Pibble Sábido', stance: 'Ateísmo' }], topics: [],
    moderator: 'Alisson', winner: 'Muhammed', provenance: P,
  },
  {
    id: 'aborto', title: 'Aborto', category: 'Bioética & Direito',
    startsAt: '2026-11-22T19:00:00-03:00', status: 'done',
    sides: [{ name: 'BlackoutDev', stance: 'Contra (menos em casos de risco de vida)' }, { name: 'Pibble Sábido', stance: 'A favor' }], topics: [],
    moderator: 'Alisson', winner: 'Pibble Sábido', provenance: P,
  },
  {
    id: 'moral-absoluta', title: 'A moral é absoluta?', category: 'Ética & Moral',
    startsAt: '2026-11-27T21:00:00-03:00', status: 'done',
    sides: [{ name: 'Eu não existo', stance: 'Moral relativa' }, { name: 'Muhammed', stance: 'Moral absoluta' }], topics: [],
    winner: 'Muhammed', provenance: P,
  },
  {
    id: 'deus-malevolo', title: 'Desafio do Deus Malévolo', category: 'Filosofia da Religião',
    startsAt: '2026-11-28T20:00:00-03:00', status: 'done',
    sides: [{ name: 'Muhammed' }, { name: 'Yan Carlos' }],
    topics: ['Problema do Mal vs. Problema do Bem', 'Livre-arbítrio', 'Privação, onisciência e simplicidade'],
    winner: 'Muhammed', provenance: P,
  },
  {
    id: 'punicao-reabilitacao', title: 'Punição vs. Reabilitação: qual reduz mais a criminalidade?', category: 'Segurança & Justiça',
    startsAt: '2026-12-06T20:00:00-03:00', status: 'scheduled',
    sides: [{ name: 'João (Merkurio)', stance: 'Defende a Reabilitação' }, { name: 'Adilson (Deixadilson)', stance: 'Defende a Punição' }], topics: [],
    provenance: P,
  },
  {
    id: 'inatingibilidade-felicidade', title: 'A Inatingibilidade da Felicidade: estado permanente ou intervalo de satisfação?', category: 'Filosofia & Psicologia',
    startsAt: '2026-12-13T20:00:00-03:00', status: 'scheduled',
    sides: [
      { name: 'Merkurio (João)', stance: 'Felicidade plena é um ideal inalcançável (apenas intervalos de satisfação / ausência de dor)' },
      { name: 'Pibble Sábido (Bryan)', stance: 'Contraponto: defesa da possibilidade de felicidade plena / contestação da tese' },
    ],
    topics: [
      'Adaptação hedônica: a banalização biológica das conquistas e do prazer',
      'Contraste insustentável: a euforia constante anula o sentido e o propósito?',
      'Felicidade na adversidade vs. crise moderna: o que a história revela sobre sua causalidade',
    ],
    provenance: P,
  },
  {
    id: 'faccoes-rj', title: 'Sacrificar vidas inocentes para acabar com facções no RJ', category: 'Ética & Moral',
    startsAt: '2027-01-09T20:00:00-03:00', status: 'scheduled',
    sides: [{ name: 'Pibble Sábido', stance: 'É moral' }, { name: 'Yan Carlos', stance: 'É imoral' }],
    topics: [
      'O bem coletivo deve prevalecer sobre os direitos individuais?',
      'A eliminação das facções justificaria uma intervenção estatal extremamente agressiva?',
      'Seria moral assumir riscos irreversíveis com resultados incertos?',
    ],
    provenance: P,
  },
]

export const creators: Creator[] = [
  {
    id: 'c1', tags: ['Filosofia', 'Economia política'],
    description: 'Conteúdo dedicado ao estudo sério de filosofia, economia política e processos históricos, explorando pensadores como Hegel e Marx e eventos marcantes do século XX.',
    image: '/assets/original/images/creator-c1.jpg', provenance: P,
  },
  {
    id: 'c3', tags: ['Ceticismo', 'Religião'],
    description: 'Conteúdo dedicado ao pensamento cético, ateísmo e crítica da religião, abordando debates filosóficos, históricos e científicos sobre a fé.',
    image: '/assets/original/images/creator-c3.jpg', provenance: P,
  },
]

export const community: CommunityInfo = {
  pitch: 'A OMNIS é uma marca de cultura digital que reúne debates, filosofia, esports, competição, comunidade e lifestyle.',
  origin: 'Fundada a partir da necessidade de criar um espaço de filosofia e pensamento crítico que realmente dialogasse com os jovens, a OMNIS expandiu essa base para se tornar um ecossistema completo. Hoje, a marca atua em diversas frentes, desde discussões culturais e produção de conteúdo até equipes competitivas, torneios e uma linha própria de vestuário e produtos.',
  fronts: ['Debates', 'Filosofia', 'Esports', 'Competição', 'Comunidade', 'Lifestyle'],
  members: { value: 2945, provenance: P },
  cadence: 'Debates ao vivo toda semana',
  discordUrl: 'https://discord.gg/filosofia',
  socials: [
    { label: 'Discord', href: 'https://discord.gg/filosofia' },
    { label: 'Instagram', href: 'https://www.instagram.com/omnisgg/' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@omnisgg' },
    { label: 'X', href: 'https://x.com/OMNISbr' },
  ],
}

export const games: Game[] = [
  { id: 'xadrez', name: 'Xadrez', state: 'live', image: '/assets/original/images/xadrez.jpg', href: '/esports/xadrez', provenance: P },
  { id: 'valorant', name: 'Valorant', state: 'open', image: '/assets/original/images/valorant.jpg', href: '/esports/valorant', provenance: P },
  { id: 'counter-strike', name: 'Counter-Strike', state: 'maintenance', image: '/assets/original/images/counter-strike.jpg', provenance: P },
  { id: 'brawl-stars', name: 'Brawl Stars', state: 'maintenance', image: '/assets/original/images/brawl-stars.jpg', provenance: P },
]

/** Catchphrases from the omnis.gg ticker. */
export const tickerPhrases = [
  'VEM PRA OMNIS', 'GG', 'CHANGE MY MIND', 'XADREZ DE MADRUGADA', 'VEM PRO PAPO',
  'NÃO LARPA', 'MENTE ABERTA', 'CULTURA DIGITAL', 'DEBATE E RESENHA', 'VEM PRO DEBATE',
]
