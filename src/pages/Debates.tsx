import { useDeferredValue, useState } from 'react'
import { useSearchParams } from 'react-router'
import { Roll } from '../components/album/Figurinha'
import { Confronto, Countdown, DebateDialog, Entry } from '../components/debate/Duel'
import { DemoBadge, DiscordCTA } from '../components/ui/ui'
import { brtDayKey, brtYMD, getDebates, type Debate } from '../data'
import { useNow } from '../lib/useNow'
import './debates.css'

type Filter = 'next' | 'done' | 'all'
const FILTERS: [Filter, string][] = [['next', 'Próximos'], ['done', 'Concluídos'], ['all', 'Todos']]
const norm = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export function Component() {
  const now = useNow(1000)
  const debates = getDebates(now)
  const [params, setParams] = useSearchParams()
  const [filter, setFilter] = useState<Filter>('next')
  const [q, setQ] = useState('')
  const query = useDeferredValue(q)

  const selected = debates.find((d) => d.id === params.get('d')) ?? null
  const open = (d: Debate) => setParams({ d: d.id }, { preventScrollReset: true })
  const close = () => setParams({}, { replace: true, preventScrollReset: true })

  const next = debates.find((d) => d.status !== 'done')
  const counts = { next: debates.filter((d) => d.status !== 'done').length, done: debates.filter((d) => d.status === 'done').length }

  const n = norm(query.trim())
  const list = debates
    .filter((d) => filter === 'all' || (filter === 'done' ? d.status === 'done' : d.status !== 'done'))
    .filter((d) => !n || norm([d.title, d.category, ...d.sides.flatMap((s) => [s.name, s.stance ?? '']), ...d.topics].join(' ')).includes(n))
  if (filter === 'done') list.reverse() // most recent first

  return (
    <div className="deb">
      <header className="deb-head wrap">
        <h1 className="deb-h">Temporada de debates</h1>
        <p className="deb-lede">Toda semana, duas posições sobem ao palco de debates no Discord. A plateia pergunta e decide no voto popular.</p>
        <div className="deb-meta">
          <Clock now={now} next={next} />
          <dl className="deb-stats">
            <div><dt>Agendados</dt><dd className="num">{counts.next}</dd></div>
            <div><dt>Concluídos</dt><dd className="num">{counts.done}</dd></div>
          </dl>
        </div>
      </header>

      {next && (
        <section className="deb-feat wrap">
          <Confronto debate={next} now={now} heading={next.status === 'live' ? 'No palco agora' : 'Próximo no palco'} onOpen={() => open(next)}>
            <div className="deb-feat-foot">
              <DiscordCTA size="lg">{next.status === 'live' ? 'Assistir agora no Discord' : 'Estar no palco'}</DiscordCTA>
              <DemoBadge provenance={next.provenance} />
            </div>
          </Confronto>
        </section>
      )}

      <div className="deb-book" data-surface="paper">
        <div className="wrap deb-grid">
          <section aria-labelledby="cal-title" className="deb-cal-wrap">
            <h2 id="cal-title" className="deb-sub">Calendário</h2>
            <Calendar debates={debates} now={now} onOpen={open} />
          </section>

          <section aria-labelledby="list-title" className="deb-list-wrap">
            <h2 id="list-title" className="deb-sub">Figurinhas da temporada</h2>
            <div className="deb-ctrl">
              <div className="tabs" role="group" aria-label="Filtrar debates">
                {FILTERS.map(([k, label]) => (
                  <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)}>{label}</button>
                ))}
              </div>
              <label className="search">
                <span className="sr-only">Buscar debates</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
                <input type="search" name="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tema, debatedor, categoria…" />
              </label>
            </div>
            <p className="deb-count" aria-live="polite">{list.length} {list.length === 1 ? 'debate' : 'debates'}</p>
            {list.length ? (
              <ol className="ent-grid">
                {list.map((d) => <li key={d.id}><Entry debate={d} onOpen={() => open(d)} /></li>)}
              </ol>
            ) : (
              <div className="deb-empty">
                <p>Nenhum debate {q ? <>para “{q}”</> : 'nesta lista'}.</p>
                {(q || filter !== 'all') && <button type="button" className="btn btn-line btn-md" onClick={() => { setQ(''); setFilter('all') }}>Ver todos</button>}
              </div>
            )}
          </section>
        </div>
      </div>

      <DebateDialog debate={selected} onClose={close} />
    </div>
  )
}

const brtClock = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', second: '2-digit' })

/** Rolling Brasília clock + countdown to the next debate. */
function Clock({ now, next }: { now: Date; next?: Debate }) {
  const t = brtClock.format(now)
  return (
    <div className="clock">
      <p className="clock-t"><Roll text={t} /><span className="sr-only">Horário de Brasília: {t.slice(0, 5)}</span></p>
      <p className="clock-cap">Agora em Brasília</p>
      {next && next.status !== 'live' && <p className="clock-cd">Próximo debate em <Countdown iso={next.startsAt} now={now} /></p>}
      {next?.status === 'live' && <p className="clock-cd">Debate ao vivo agora</p>}
    </div>
  )
}

const WEEK = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB']

/** Checklist page: the month grid, with debate days printed as stickers. */
function Calendar({ debates, now, onOpen }: { debates: Debate[]; now: Date; onOpen: (d: Debate) => void }) {
  const today = brtYMD(now)
  const [cursor, setCursor] = useState({ y: today.y, m: today.m })
  const byDay = new Map<string, Debate>()
  for (const d of debates) byDay.set(brtDayKey(new Date(d.startsAt)), d)

  const first = new Date(Date.UTC(cursor.y, cursor.m, 1))
  const days = new Date(Date.UTC(cursor.y, cursor.m + 1, 0)).getUTCDate()
  const lead = first.getUTCDay()
  const month = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(first)
  const shift = (n: number) => setCursor(({ y, m }) => ({ y: y + Math.floor((m + n) / 12), m: (((m + n) % 12) + 12) % 12 }))
  const key = (d: number) => `${String(d).padStart(2, '0')}/${String(cursor.m + 1).padStart(2, '0')}/${cursor.y}`
  const chevron = (d: string) => <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>

  return (
    <div className="cal">
      <div className="cal-head">
        <button type="button" onClick={() => shift(-1)} aria-label="Mês anterior">{chevron('M15 5l-7 7 7 7')}</button>
        <p className="cal-month" aria-live="polite">{month}</p>
        <button type="button" onClick={() => shift(1)} aria-label="Próximo mês">{chevron('M9 5l7 7-7 7')}</button>
      </div>
      <table className="cal-grid">
        <caption className="sr-only">Debates em {month}</caption>
        <thead>
          <tr>{WEEK.map((w) => <th key={w} scope="col" className="cal-wd"><abbr title={w}>{w}</abbr></th>)}</tr>
        </thead>
        <tbody>
          {Array.from({ length: Math.ceil((lead + days) / 7) }, (_, r) => (
            <tr key={r}>
              {Array.from({ length: 7 }, (_, c) => {
                const day = r * 7 + c - lead + 1
                if (day < 1 || day > days) return <td key={c} />
                const deb = byDay.get(key(day))
                const isToday = today.y === cursor.y && today.m === cursor.m && today.d === day
                return (
                  <td key={c} data-today={isToday || undefined} aria-current={isToday ? 'date' : undefined}>
                    {deb ? (
                      <button type="button" className="cal-day" data-status={deb.status} onClick={() => onOpen(deb)} aria-label={`${day}: ${deb.title}`}>{day}</button>
                    ) : <span className="cal-day">{day}</span>}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="cal-legend"><i data-status="scheduled" />agendado <i data-status="done" />concluído <i data-status="today" />hoje</p>
    </div>
  )
}
