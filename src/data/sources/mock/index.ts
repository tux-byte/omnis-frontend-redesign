/**
 * Invented demo data. Every record carries `isMock: true` and the UI must show <DemoBadge />.
 * Never present these as real members, numbers or activity.
 */
import type { Member, Reel, Room } from '../../types'

export const presence: Member[] = [
  { handle: 'socratico', name: 'Usuário demo 1', status: 'in-call', isMock: true },
  { handle: 'aporia', name: 'Usuário demo 2', status: 'online', isMock: true },
  { handle: 'dialetica', name: 'Usuário demo 3', status: 'idle', isMock: true },
]

export const rooms: Room[] = [
  { id: 'debate-stage', name: 'Debate Stage', kind: 'stage', participants: 0, open: false, isMock: true },
  { id: 'ao-vivo', name: 'Ao vivo', kind: 'live', participants: 0, open: false, isMock: true },
  { id: 'chamada-1', name: 'Chamada 1', kind: 'community', participants: 0, open: true, isMock: true },
  { id: 'chamada-2', name: 'Chamada 2', kind: 'community', participants: 0, open: true, isMock: true },
  { id: 'chamada-3', name: 'Chamada 3', kind: 'community', participants: 0, open: true, isMock: true },
  { id: 'chamada-4', name: 'Chamada 4', kind: 'community', participants: 0, open: true, isMock: true },
]

export const reels: Reel[] = []
