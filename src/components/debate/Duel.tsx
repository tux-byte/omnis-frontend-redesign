import { useEffect, useRef, type PointerEvent } from 'react'
import { brtDay, brtLong, brtMonthShort, brtTime, brtWeekdayShort, type Debate } from '../../data'
import { DemoBadge, DiscordCTA, Tag } from '../ui/ui'
import './debate.css'

const STATUS = { scheduled: 'Agendado', live: 'Ao vivo', done: 'Encerrado' } as const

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

/** Countdown to `iso`, from `now`. Renders nothing once the debate has started. */
export function Countdown({ iso, now }: { iso: string; now: Date }) {
  const ms = new Date(iso).getTime() - now.getTime()
  if (ms <= 0) return null
  const s = Math.floor(ms / 1000)
  const parts: [number, string][] = [[Math.floor(s / 86400), 'd'], [Math.floor(s / 3600) % 24, 'h'], [Math.floor(s / 60) % 60, 'min'], [s % 60, 's']]
  const shown = parts[0][0] > 0 ? parts.slice(0, 3) : parts.slice(1)
  return (
    <span className="cd" role="timer" aria-label={`Começa em ${shown.map(([v, u]) => `${v}${u}`).join(' ')}`}>
      {shown.map(([v, u]) => (
        <span key={u} aria-hidden="true"><b>{String(v).padStart(2, '0')}</b>{u}</span>
      ))}
    </span>
  )
}

/**
 * Tese × antítese: the two sides split by the axis. Violet left, cyan right.
 * The axis leans toward the side under the pointer (fine pointers only, see CSS).
 */
export function Duel({ debate, size = 'lg', onOpen }: { debate: Debate; size?: 'lg' | 'md'; onOpen?: () => void }) {
  const [a, b] = debate.sides
  const lean = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--lean', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
  }
  const Title = size === 'lg' ? 'h3' : 'h4'
  return (
    <article className={`duel duel-${size}`} data-status={debate.status} onPointerMove={lean} onPointerLeave={(e) => e.currentTarget.style.setProperty('--lean', '0')}>
      <header className="duel-meta">
        <span className="label"><When iso={debate.startsAt} /></span>
        <Tag>{debate.category}</Tag>
        <StatusTag status={debate.status} />
      </header>
      <Title className="duel-title">
        {onOpen ? <button type="button" className="duel-open" onClick={onOpen}>{debate.title}</button> : debate.title}
      </Title>
      <div className="duel-sides">
        <Side side={a} tone="thesis" winner={debate.winner} />
        <span className="duel-x" aria-hidden="true"><i />×<i /></span>
        <span className="sr-only">contra</span>
        <Side side={b} tone="antithesis" winner={debate.winner} />
      </div>
    </article>
  )
}

function Side({ side, tone, winner }: { side: Debate['sides'][number]; tone: 'thesis' | 'antithesis'; winner?: string }) {
  return (
    <p className={`side side-${tone}`}>
      <strong>{side.name}</strong>
      {side.stance && <span className="side-stance">{side.stance}</span>}
      {winner === side.name && <span className="side-win">Vencedor · voto popular</span>}
    </p>
  )
}

/** Detail dialog. Controlled by `debate` (null = closed). */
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
    <dialog ref={ref} className="ddlg" aria-labelledby="ddlg-title" onClose={onClose} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
      {shown && (
        <div className="ddlg-in">
          <button type="button" className="ddlg-x" aria-label="Fechar" onClick={() => ref.current?.close()}>×</button>
          <div className="duel-meta">
            <Tag>{shown.category}</Tag>
            <StatusTag status={shown.status} />
          </div>
          <h2 id="ddlg-title" className="ddlg-title">{shown.title}</h2>
          <p className="label ddlg-when"><When iso={shown.startsAt} long /></p>
          <div className="duel-sides">
            <Side side={shown.sides[0]} tone="thesis" winner={shown.winner} />
            <span className="duel-x" aria-hidden="true"><i />×<i /></span>
            <span className="sr-only">contra</span>
            <Side side={shown.sides[1]} tone="antithesis" winner={shown.winner} />
          </div>
          <dl className="ddlg-facts">
            {shown.moderator && <><dt>Mediação</dt><dd>{shown.moderator}</dd></>}
            {shown.topics.length > 0 && (
              <><dt>Tópicos</dt><dd><ol>{shown.topics.map((t) => <li key={t}>{t}</li>)}</ol></dd></>
            )}
            <dt>Onde</dt><dd>Palco de debates no Discord da OMNIS</dd>
          </dl>
          <div className="ddlg-foot">
            <DiscordCTA size="lg">{shown.status === 'done' ? 'Próximos no Discord' : shown.status === 'live' ? 'Assistir agora no Discord' : 'Estar no palco'}</DiscordCTA>
            <DemoBadge provenance={shown.provenance} />
          </div>
        </div>
      )}
    </dialog>
  )
}
