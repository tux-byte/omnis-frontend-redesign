/**
 * Single integration point. Pages import only from here.
 * To go live, replace the bodies below with calls to the original backend
 * (Supabase RPC/REST, LiveKit) keeping the same signatures — see docs/INTEGRATION.md.
 */
import * as snapshot from './sources/snapshot'
import * as mock from './sources/mock'
import type { Debate, DebateStatus, StageStatus } from './types'

export type * from './types'

const LIVE_WINDOW_MS = 2.5 * 60 * 60 * 1000

/** Status follows the clock, so the demo stays truthful after the capture date. */
export function statusAt(d: Debate, now: Date): DebateStatus {
  const start = new Date(d.startsAt).getTime()
  const t = now.getTime()
  if (t < start) return 'scheduled'
  if (t < start + LIVE_WINDOW_MS) return 'live'
  return 'done'
}

export function getDebates(now = new Date()): Debate[] {
  return snapshot.debates
    .map((d) => ({ ...d, status: statusAt(d, now) }))
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
}

export function getUpcoming(now = new Date()): Debate[] {
  return getDebates(now).filter((d) => d.status !== 'done')
}

export function getStageStatus(now = new Date()): StageStatus {
  const next = getUpcoming(now)[0]
  if (!next) return { state: 'closed' }
  if (next.status === 'live') return { state: 'live', next }
  const sameDay = brtDayKey(new Date(next.startsAt)) === brtDayKey(now)
  return { state: sameDay ? 'opening-today' : 'closed', next }
}

export const getCreators = () => snapshot.creators
export const getCommunity = () => snapshot.community
export const getGames = () => snapshot.games
export const getTickerPhrases = () => snapshot.tickerPhrases
export const getPresence = () => mock.presence
export const getRooms = () => mock.rooms
export const getReels = () => mock.reels

/* ---------- BRT formatting (America/Sao_Paulo, the site's reference clock) ---------- */
const TZ = 'America/Sao_Paulo'
const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('pt-BR', { timeZone: TZ, ...o })
const dayKey = fmt({ year: 'numeric', month: '2-digit', day: '2-digit' })
export const brtDayKey = (d: Date) => dayKey.format(d)
export const brtTime = (d: Date) => fmt({ hour: '2-digit', minute: '2-digit' }).format(d)
export const brtDay = (d: Date) => fmt({ day: '2-digit' }).format(d)
export const brtMonthShort = (d: Date) => fmt({ month: 'short' }).format(d).replace('.', '').toUpperCase()
export const brtWeekdayShort = (d: Date) => fmt({ weekday: 'short' }).format(d).replace('.', '').toUpperCase()
export const brtLong = (d: Date) => fmt({ weekday: 'long', day: 'numeric', month: 'long' }).format(d)
/** BRT calendar parts, for month grids. */
export function brtYMD(d: Date) {
  const [day, month, year] = brtDayKey(d).split('/').map(Number)
  return { y: year, m: month - 1, d: day }
}
