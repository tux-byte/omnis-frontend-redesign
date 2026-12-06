import { Link } from 'react-router'
import { PhiMark } from '../components/brand/Brand'
import { Agora } from '../components/home/Agora'
import { Countdown, Duel, When } from '../components/debate/Duel'
import { ButtonLink, DemoBadge, DiscordCTA, Tag } from '../components/ui/ui'
import { getCommunity, getCreators, getGames, getStageStatus, getUpcoming, type Game, type StageStatus } from '../data'
import { gsap, SplitText, useGsap } from '../lib/motion'
import { useNow } from '../lib/useNow'
import '../components/home/home.css'

export function Component() {
  const now = useNow(1000)
  const stage = getStageStatus(now)
  const upcoming = getUpcoming(now)
  const c = getCommunity()

  const ref = useGsap<HTMLDivElement>((scope, reduced) => {
    if (reduced) return
    // Origin text lights up word by word as it is read.
    const split = SplitText.create(scope.querySelector('.mf-text')!, { type: 'words' })
    gsap.fromTo(split.words, { opacity: 0.16 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: '.mf-text', start: 'top 78%', end: 'bottom 50%', scrub: true },
    })
    gsap.fromTo('.mf-fronts li', { opacity: 0.18 }, {
      opacity: 1, stagger: 0.2, ease: 'none',
      scrollTrigger: { trigger: '.mf-fronts', start: 'top 85%', end: 'bottom 55%', scrub: true },
    })
    // Final mark: the ring closes, the owl is drawn, the axis rises.
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.fin', start: 'top 75%', end: 'center 55%', scrub: 0.6 } })
    tl.fromTo('.fin-mark .phi-ring, .fin-mark .phi-owl path', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.08, ease: 'none' })
      .fromTo('.fin-mark .phi-owl circle', { opacity: 0 }, { opacity: 1 }, '>-0.1')
      .fromTo('.fin-mark .phi-beam', { scaleY: 0, transformOrigin: '50% 50%' }, { scaleY: 1, ease: 'expo.out' }, '<')
  })

  return (
    <div ref={ref} className="home">
      {/* 01 — Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <Agora />
        <div className="hero-in wrap">
          <p className="hero-eyebrow label">digital culture brand <span aria-hidden="true">·</span> filosofia, debates e esports</p>
          <h1 id="hero-title" className="hero-title display">
            <span className="ln"><span>think.</span></span>
            <span className="ln"><span>play.</span></span>
            <span className="ln"><span><em className="axis-text">debate.</em></span></span>
          </h1>
          <div className="hero-foot">
            <p className="hero-lede">Uma ágora digital para quem gosta de pensar alto. Debates ao vivo toda semana, comunidade no Discord.</p>
            <div className="hero-actions">
              <DiscordCTA size="xl">Entrar na ágora</DiscordCTA>
              <StageCard stage={stage} now={now} />
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Palco */}
      <section className="sec wrap" aria-labelledby="palco-title">
        <header className="sec-head">
          <p className="label sec-num">02 — Palco</p>
          <h2 id="palco-title" className="sec-title">Quem tem <em>razão?</em></h2>
          <p className="sec-lede">Toda semana, duas posições sobem ao palco de debates no Discord. A plateia pergunta — e decide no voto popular.</p>
        </header>
        {upcoming[0] ? (
          <>
            <Link to={`/debates?d=${upcoming[0].id}`} viewTransition className="feat">
              <Duel debate={upcoming[0]} />
            </Link>
            <div className="next-list">
              {upcoming.slice(1, 3).map((d) => (
                <Link key={d.id} to={`/debates?d=${d.id}`} viewTransition className="feat">
                  <Duel debate={d} size="md" />
                </Link>
              ))}
            </div>
          </>
        ) : (
          <p className="empty">Nenhum debate agendado agora. A próxima rodada é anunciada primeiro no Discord.</p>
        )}
        <div className="sec-foot">
          <ButtonLink to="/debates" size="lg">Agenda completa</ButtonLink>
          {upcoming[0] && <DemoBadge provenance={upcoming[0].provenance} />}
        </div>
      </section>

      {/* 03 — Origem */}
      <section className="sec wrap mf" aria-labelledby="mf-title">
        <header className="sec-head">
          <p className="label sec-num">03 — Origem</p>
          <h2 id="mf-title" className="sec-title">Filosofia que <em>conversa</em> com quem joga.</h2>
        </header>
        <p className="mf-text">{c.origin}</p>
        <ul className="mf-fronts" aria-label="Frentes da OMNIS">
          {c.fronts.map((f) => <li key={f}>{f}</li>)}
        </ul>
        <p className="mf-count">
          <strong>{c.members.value.toLocaleString('pt-BR')}</strong>
          <span>membros no Discord</span>
          <DemoBadge provenance={c.members.provenance} />
        </p>
      </section>

      {/* 04 — Vídeos */}
      <section className="sec wrap" aria-labelledby="cr-title">
        <header className="sec-head">
          <p className="label sec-num">04 — Vídeos</p>
          <h2 id="cr-title" className="sec-title">A OMNIS também está <em>nos vídeos.</em></h2>
        </header>
        <ul className="cr">
          {getCreators().map((cr, i) => (
            <li key={cr.id} className="cr-item">
              <figure>
                <img src={cr.image} alt={`Criador de conteúdo da OMNIS (${cr.tags.join(', ')})`} loading="lazy" decoding="async" />
                <figcaption>
                  <span className="label cr-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="cr-tags">{cr.tags.map((t) => <Tag key={t}>{t}</Tag>)}</span>
                  <p>{cr.description}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* 05 — Esports */}
      <section className="sec wrap" aria-labelledby="es-title">
        <header className="sec-head">
          <p className="label sec-num">05 — Esports</p>
          <h2 id="es-title" className="sec-title">Pensar também é <em>jogar.</em></h2>
        </header>
        <ul className="games">
          {getGames().map((g) => <GameRow key={g.id} game={g} />)}
        </ul>
      </section>

      {/* 06 — Entrar */}
      <section className="fin wrap" aria-labelledby="fin-title">
        <PhiMark owl className="fin-mark" />
        <h2 id="fin-title" className="fin-title display">Entre na <em className="axis-text">ágora.</em></h2>
        <p className="fin-lede">A conversa acontece no Discord. Ao vivo, toda semana — e no resto do tempo também.</p>
        <DiscordCTA size="xl">Entrar no Discord</DiscordCTA>
      </section>
    </div>
  )
}

function StageCard({ stage, now }: { stage: StageStatus; now: Date }) {
  const next = stage.next
  if (!next) return <p className="stage label">Palco · agenda em breve</p>
  return (
    <Link to={`/debates?d=${next.id}`} viewTransition className="stage" data-state={stage.state}>
      <span className="stage-row label">
        {stage.state === 'live' ? <Tag tone="live">Palco ao vivo</Tag> : <span>{stage.state === 'opening-today' ? 'Palco abre hoje' : 'Próximo debate'}</span>}
        <When iso={next.startsAt} />
      </span>
      <span className="stage-title">{next.title}</span>
      {stage.state !== 'live' && <span className="label stage-cd"><Countdown iso={next.startsAt} now={now} /></span>}
    </Link>
  )
}

const GAME_STATE = { live: 'Ao vivo', open: 'Inscrições abertas', maintenance: 'Em manutenção' } as const

function GameRow({ game }: { game: Game }) {
  const body = (
    <>
      <span className="game-name">{game.name}</span>
      <Tag tone={game.state === 'live' ? 'live' : game.state === 'open' ? 'antithesis' : 'line'}>{GAME_STATE[game.state]}</Tag>
      <img src={game.image} alt="" loading="lazy" decoding="async" />
    </>
  )
  return (
    <li className="game" data-state={game.state}>
      {game.href ? <Link to={game.href} viewTransition>{body}</Link> : <div>{body}</div>}
    </li>
  )
}
