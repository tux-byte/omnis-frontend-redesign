/** Contracts shared by every data source (snapshot, mock, future api). */

/** Where a record came from. `snapshot` = published by OMNIS on omnis.gg; `mock` = invented for the demo. */
export type Provenance = { source: 'snapshot'; capturedAt: string } | { source: 'mock' }

export type DebateStatus = 'scheduled' | 'live' | 'done'

export interface DebateSide {
  name: string
  /** Position defended, as published. Empty when OMNIS did not publish one. */
  stance?: string
}

export interface Debate {
  id: string
  title: string
  category: string
  /** ISO 8601 with -03:00 (BRT). */
  startsAt: string
  status: DebateStatus
  /** [thesis, antithesis] — rendered violet / cyan. */
  sides: [DebateSide, DebateSide]
  topics: string[]
  moderator?: string
  /** Popular-vote winner, only for finished debates when published. */
  winner?: string
  provenance: Provenance
}

export interface Creator {
  id: string
  tags: string[]
  description: string
  image: string
  provenance: Provenance
}

export interface CommunityInfo {
  pitch: string
  origin: string
  fronts: string[]
  /** Member count as displayed on omnis.gg at capture time. */
  members: { value: number; provenance: Provenance }
  cadence: string
  discordUrl: string
  socials: { label: string; href: string }[]
}

export type GameState = 'live' | 'open' | 'maintenance'
export interface Game {
  id: string
  name: string
  state: GameState
  image: string
  href?: string
  provenance: Provenance
}

export interface Member {
  handle: string
  name: string
  status: 'online' | 'idle' | 'in-call' | 'offline'
  isMock: true
}

export interface Room {
  id: string
  name: string
  kind: 'stage' | 'live' | 'community'
  participants: number
  open: boolean
  isMock: true
}

export interface Reel {
  id: string
  author: string
  caption: string
  likes: number
  comments: number
  poster: string
  isMock: true
}

export interface StageStatus {
  state: 'closed' | 'opening-today' | 'live'
  next?: Debate
}
