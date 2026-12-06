import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router'
import { brtDay, brtLong, brtMonthShort, brtTime, brtWeekdayShort, getDebates, type Debate } from '../../data'
import { Figurinha, Roll, Slot } from '../album/Figurinha'
import { DemoBadge, DiscordCTA, Tag } from '../ui/ui'
import './debate.css'

const STATUS = { scheduled: 'Agendado', live: 'Ao vivo', done: 'Encerrado' } as const

/** Album number of a debate: its place in the season, in date order. */
const ORDER = getDebates().map((d) => d.id)
export const debateNo = (d: Debate) => String(ORDER.indexOf(d.id) + 1).padStart(2, '0')

export function StatusTag({ status }: { status: Debate['status'] }) {
  return <Tag tone={status === 'live' ? 'live' : 'line'}>{STATUS[status]}</Tag>
}

export function When({ iso, long = false }: { iso: string; long?: boolean }) {
  const d = new Date(iso)
  return (
    <time dateTime={iso}>
      {long ? brtLong(d) : `${brtWeekdayShort(d)} ${brtDay(d)} ${brtMonthShort(d)}`} · {brtTime(d)} <abbr title="Horário de Brasília">BRT</abbr>
    </time>
  )
}

/** Rolling countdown to `iso`, from `now`. Renders nothing once the debate has started. */
export function Countdown({ iso, now }: { iso: string; now: Date }) {
  const ms = new Date(iso).getTime() - now.getTime()
  if (ms <= 0) return null
  const s = Math.floor(ms / 1000)
  const parts: [number, string][] = [[Math.floor(s / 86400), 'd'], [Math.floor(s / 3600) % 24, 'h'], [Math.floor(s / 60) % 60, 'min'], [s % 60, 's']]
  const shown = parts[0][0] > 0 ? parts.slice(0, 3) : parts.slice(1)
  return (
    <span className="cd" role="timer" aria-label={`Começa em ${shown.map(([v, u]) => `${v}${u}`).join(' ')}`}>
      {shown.map(([v, u]) => (
        <span key={u} className="cd-u"><Roll text={String(v).padStart(2, '0')} /><small aria-hidden="true">{u}</small></span>
      ))}
    </span>
  )
}

function Title({ debate, onOpen }: { debate: Debate; onOpen?: () => void }) {
  return onOpen
    ? <button type="button" className="hit" onClick={onOpen}>{debate.title}</button>
    : <Link to={`/debates?d=${debate.id}`} viewTransition className="hit">{debate.title}</Link>
}

/**
 * The week's confrontation: two debaters as stickers across a printed ×, the clock rolling down to the stage.
 * The title opens the debate (dialog on /debates, deep link elsewhere).
 */
export function Confronto({ debate, now, heading, onOpen, children }: {
  debate: Debate; now: Date; heading: ReactNode; onOpen?: () => void; children?: ReactNode
}) {
  const [a, b] = debate.sides
  const no = debateNo(debate)
  return (
    <article className="cf" aria-labelledby={`cf-${debate.id}`}>
      <h2 id={`cf-${debate.id}`} className="cf-h">{heading}</h2>
      <div className="cf-meta">
        <span className="num cf-no">Nº {no}</span>
        <Tag>{debate.category}</Tag>
        {debate.status !== 'scheduled' && <StatusTag status={debate.status} />}
      </div>
      <p className="cf-title"><Title debate={debate} onOpen={onOpen} /></p>
      <div className="cf-pair" data-slap>
        <Figurinha n={`${no}A`} name={a.name} note={a.stance} tone="violet" size="l" tilt={-3} />
        <span className="cf-x" aria-hidden="true">×</span>
        <span className="sr-only">contra</span>
        <Figurinha n={`${no}B`} name={b.name} note={b.stance} tone="cyan" size="l" tilt={2.5} />
      </div>
      <div className="cf-when">
        <p className="cf-date"><When iso={debate.startsAt} long /></p>
        {debate.status === 'live'
          ? <Tag tone="live">Ao vivo no Discord</Tag>
          : <Countdown iso={debate.startsAt} now={now} />}
      </div>
      {children}
    </article>
  )
}

/**
 * One debate as an album entry. Finished debates are collected stickers (the popular-vote winner is the foil one);
 * scheduled debates are empty slots with the debaters' names printed, waiting for the night.
 */
export function Entry({ debate, onOpen }: { debate: Debate; onOpen?: () => void }) {
  const [a, b] = debate.sides
  const no = debateNo(debate)
  const got = debate.status !== 'scheduled'
  const side = (s: Debate['sides'][number], k: 'A' | 'B', tone: 'violet' | 'cyan', tilt: number) => got
    ? <Figurinha n={`${no}${k}`} name={s.name} tone={debate.winner === s.name ? 'foil' : tone} size="s" tilt={tilt} />
    : <Slot n={`${no}${k}`} label={s.name} size="s" />
  return (
    <article className="ent" data-status={debate.status}>
      <div className="ent-head">
        <span className="num ent-no">Nº {no}</span>
        <span className="ent-when"><When iso={debate.startsAt} /></span>
        {debate.status === 'live' && <StatusTag status="live" />}
      </div>
      <h3 className="ent-title"><Title debate={debate} onOpen={onOpen} /></h3>
      <div className="ent-pair" data-slap>
        {side(a, 'A', 'violet', -2)}
        <span className="ent-x" aria-hidden="true">×</span>
        <span className="sr-only">contra</span>
        {side(b, 'B', 'cyan', 1.5)}
      </div>
      <p className="ent-foot">
        {debate.winner ? <>Voto popular: <strong>{debate.winner}</strong></> : debate.status === 'done' ? 'Resultado não publicado' : debate.category}
      </p>
    </article>
  )
}

/** "Verso da figurinha": the back of the sticker, with everything OMNIS published about the debate. Controlled by `debate` (null = closed). */
export function DebateDialog({ debate, onClose }: { debate: Debate | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  // Keep the last debate rendered while the close transition runs.
  const last = useRef<Debate | null>(null)
  if (debate) last.current = debate
  const shown = last.current
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (debate && !d.open) d.showModal()
    if (!debate && d.open) d.close()
  }, [debate])

  return (
    <dialog ref={ref} className="ddlg" data-surface="paper" aria-labelledby="ddlg-title" onClose={onClose} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
      {shown && (
        <div className="ddlg-in">
          <button type="button" className="ddlg-x" aria-label="Fechar" onClick={() => ref.current?.close()}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
          <div className="ddlg-meta">
            <span className="num ddlg-no">Nº {debateNo(shown)}</span>
            <Tag>{shown.category}</Tag>
            <StatusTag status={shown.status} />
          </div>
          <h2 id="ddlg-title" className="ddlg-title">{shown.title}</h2>
          <p className="ddlg-when"><When iso={shown.startsAt} long /></p>
          <ul className="ddlg-sides" aria-label="Debatedores">
            {shown.sides.map((s, i) => (
              <li key={s.name} data-tone={i ? 'cyan' : 'violet'}>
                <span className="num">{debateNo(shown)}{i ? 'B' : 'A'}</span>
                <strong>{s.name}</strong>
                {s.stance && <span>{s.stance}</span>}
                {shown.winner === s.name && <em className="ddlg-win">venceu no voto popular</em>}
              </li>
            ))}
          </ul>
          <dl className="ddlg-facts">
            {shown.moderator && <><dt>Mediação</dt><dd>{shown.moderator}</dd></>}
            {shown.topics.length > 0 && (
              <><dt>Tópicos</dt><dd><ol>{shown.topics.map((t) => <li key={t}>{t}</li>)}</ol></dd></>
            )}
            <dt>Onde</dt><dd>Palco de debates no Discord da OMNIS</dd>
          </dl>
          <div className="ddlg-foot">
            <DiscordCTA size="lg" tone="ink">{shown.status === 'done' ? 'Próximos no Discord' : shown.status === 'live' ? 'Assistir agora no Discord' : 'Estar no palco'}</DiscordCTA>
            <DemoBadge provenance={shown.provenance} />
          </div>
        </div>
      )}
    </dialog>
  )
}
