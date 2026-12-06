import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { PhiMark, Wordmark } from '../components/brand/Brand'
import { Figurinha, Lenticular, Roll, Slot, useSeen } from '../components/album/Figurinha'
import { Foil } from '../components/album/Foil'
import { StickerToy } from '../components/album/StickerToy'
import { Confronto, Entry } from '../components/debate/Duel'
import { ButtonLink, DemoBadge, DiscordCTA, DISCORD_URL, Tag } from '../components/ui/ui'
import { brtDayKey, getCommunity, getCreators, getDebates, getGames, type Debate, type Game } from '../data'
import { gsap, useGsap } from '../lib/motion'
import { useNow } from '../lib/useNow'
import '../components/home/home.css'

const IMG = '/assets/original/images'
const VID = '/assets/original/videos'

/** Art printed on each front's sticker (fronts as published on omnis.gg). */
const FRONT_ART: Record<string, { tone: 'violet' | 'cyan' | 'paper' | 'ink' | 'foil'; art: ReactNode }> = {
  Debates: { tone: 'violet', art: <span className="front-x" aria-hidden="true">×</span> },
  Filosofia: { tone: 'paper', art: <PhiMark owl className="front-owl" /> },
  Esports: { tone: 'ink', art: <img src={`${IMG}/xadrez.jpg`} alt="" loading="lazy" decoding="async" /> },
  Competição: { tone: 'ink', art: <img src={`${IMG}/chess-torneios-king.jpg`} alt="" loading="lazy" decoding="async" /> },
  Comunidade: { tone: 'ink', art: <Lenticular src={`${VID}/omni.mp4`} poster={`${VID}/omni_poster.jpg`} /> },
  Lifestyle: { tone: 'foil', art: <PhiMark className="front-phi" /> },
}

function heading(d: Debate, now: Date) {
  if (d.status === 'live') return 'No palco agora'
  if (brtDayKey(new Date(d.startsAt)) === brtDayKey(now)) return 'Confronto de hoje'
  return new Date(d.startsAt).getTime() - now.getTime() < 7 * 864e5 ? 'Confronto da semana' : 'Próximo confronto'
}

export function Component() {
  const now = useNow(1000)
  const debates = getDebates(now)
  const next = debates.find((d) => d.status !== 'done')
  const got = debates.filter((d) => d.status !== 'scheduled').length
  const c = getCommunity()
  const members = c.members.value.toLocaleString('pt-BR')
  const [countRef, seen] = useSeen<HTMLParagraphElement>()

  const ref = useGsap<HTMLDivElement>((scope, reduced) => {
    if (reduced) return
    // The slap: each page's stickers land once, with a small overshoot, when the page arrives.
    const land = { scale: 1.16, y: -16, opacity: 0, rotation: () => gsap.utils.random(-9, 9), duration: 0.5, ease: 'back.out(1.7)', stagger: 0.05 }
    gsap.from(scope.querySelectorAll('.spread .fig, .spread .slot, .spread .toy'), { ...land, delay: 0.2 })
    scope.querySelectorAll<HTMLElement>('[data-page]').forEach((page) => {
      const els = page.querySelectorAll('.fig, .slot')
      if (els.length) gsap.from(els, { ...land, scrollTrigger: { trigger: page, start: 'top 72%', once: true } })
    })
    // The pack: esports stickers start stacked inside a foil pack, which tears away and fans them into their slots.
    const grid = scope.querySelector<HTMLElement>('.es-grid')
    if (!grid) return
    const items = gsap.utils.toArray<HTMLElement>('.es-grid > li')
    const box = grid.getBoundingClientRect()
    gsap.set('.pack', { autoAlpha: 1 })
    const tl = gsap.timeline({ scrollTrigger: { trigger: grid, start: 'top 70%', once: true } })
    tl.to('.pack', { yPercent: -70, rotation: -10, autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, 0.1)
    items.forEach((el, i) => {
      const r = el.getBoundingClientRect()
      tl.from(el, {
        x: box.left + box.width / 2 - (r.left + r.width / 2), y: box.top + box.height / 2 - (r.top + r.height / 2),
        rotation: (i - 1.5) * 7, duration: 0.85, ease: 'expo.out', immediateRender: true,
      }, 0.3 + i * 0.06)
    })
  })

  return (
    <div ref={ref} className="home">
      {/* Spread: violet plate + the week's confrontation */}
      <section className="spread" aria-labelledby="hero-title">
        <div className="plate" data-surface="violet">
          <PhiMark owl className="plate-mark" />
          <h1 id="hero-title" className="plate-h display"><span>think.</span> <span>play.</span> <span>debate.</span></h1>
          <p className="plate-lede">Uma ágora digital: debates ao vivo toda semana, filosofia e esports no Discord.</p>
          <div className="plate-cta">
            <DiscordCTA size="xl">Entrar no Discord</DiscordCTA>
            <ButtonLink to="/debates" size="xl">Ver a agenda</ButtonLink>
          </div>
        </div>
        <div className="page" data-surface="ink">
          {next ? (
            <Confronto debate={next} now={now} heading={heading(next, now)} />
          ) : (
            <div className="cf">
              <h2 className="cf-h">Próxima rodada</h2>
              <p className="cf-title">A próxima rodada é anunciada primeiro no Discord.</p>
            </div>
          )}
          <div className="spread-slot">
            <Slot n="000" label="falta você" href={DISCORD_URL} />
            <StickerToy />
          </div>
        </div>
      </section>

      {/* Season: every debate is a page; collected stickers for the done ones */}
      <section className="pg" data-surface="paper" data-page aria-labelledby="tp-title">
        <div className="wrap">
          <header className="pg-head">
            <h2 id="tp-title" className="pg-h">Temporada de debates</h2>
            <p className="pg-lede">Cada debate é uma página do álbum. A figurinha brilhante é de quem venceu no voto popular da plateia.</p>
            <p className="tp-meter">
              <span className="sr-only">{got} de {debates.length} debates realizados</span>
              <span className="tp-n num" aria-hidden="true">{got}/{debates.length}</span>
              <span className="tp-l" aria-hidden="true">coladas</span>
            </p>
          </header>
          <ol className="ent-grid">
            {debates.map((d) => <li key={d.id}><Entry debate={d} /></li>)}
          </ol>
          <div className="pg-foot">
            <ButtonLink to="/debates" tone="ink" size="lg">Agenda completa</ButtonLink>
            <DemoBadge provenance={debates[0].provenance} />
          </div>
        </div>
      </section>

      {/* The agora: origin, fronts as stickers, members rolling in */}
      <section className="pg" data-surface="ink" data-page aria-labelledby="ag-title">
        <div className="wrap ag">
          <div className="ag-text">
            <h2 id="ag-title" className="pg-h">Filosofia que conversa com quem joga.</h2>
            <p className="ag-origin">{c.origin}</p>
            <p ref={countRef} className="ag-count">
              <Roll text={seen ? members : members.replace(/\d/g, '0')} className="ag-num" />
              <span className="sr-only">{members}</span>
              <span>membros no Discord</span>
              <DemoBadge provenance={c.members.provenance} />
            </p>
          </div>
          <ul className="ag-fronts" aria-label="Frentes da OMNIS">
            {c.fronts.map((f, i) => {
              const a = FRONT_ART[f] ?? { tone: 'violet' as const, art: undefined }
              return <li key={f}><Figurinha n={`F${i + 1}`} name={f} tone={a.tone} art={a.art} tilt={[-3, 2, -1.5, 3, -2.5, 1.5][i % 6]} /></li>
            })}
          </ul>
        </div>
      </section>

      {/* Creators */}
      <section className="pg" data-surface="violet" data-page aria-labelledby="cr-title">
        <div className="wrap">
          <header className="pg-head">
            <h2 id="cr-title" className="pg-h">A OMNIS também está nos vídeos</h2>
          </header>
          <ul className="cr">
            {getCreators().map((cr, i) => (
              <li key={cr.id}>
                <Figurinha n={`C${i + 1}`} name={cr.tags.join(' · ')} tone="ink" size="l" tilt={i ? 2.5 : -2.5}
                  art={<img src={cr.image} alt={`Criador de conteúdo da OMNIS (${cr.tags.join(', ')})`} loading="lazy" decoding="async" />} />
                <p>{cr.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Esports: the pack */}
      <section className="pg" data-surface="cyan" aria-labelledby="es-title">
        <div className="wrap">
          <header className="pg-head">
            <h2 id="es-title" className="pg-h">Pensar também é jogar</h2>
            <p className="pg-lede">Xadrez ao vivo, Valorant com inscrições abertas. Counter-Strike e Brawl Stars voltam depois da manutenção.</p>
          </header>
          <div className="es">
            <ul className="es-grid">
              {getGames().map((g, i) => <GameSticker key={g.id} game={g} i={i} />)}
            </ul>
            <div className="pack" aria-hidden="true">
              <Foil className="pack-foil"><Wordmark title="OMNIS" className="pack-mark" /><span className="pack-label">pacote esports</span></Foil>
            </div>
          </div>
        </div>
      </section>

      {/* Close: the rarest sticker and the empty slot */}
      <section className="pg fin" data-surface="ink" data-page aria-labelledby="fin-title">
        <div className="wrap fin-in">
          <div className="fin-pair">
            <Figurinha n="00" name="OMNIS" note="a mais rara" tone="foil" size="l" tilt={-4}
              art={<img src="/assets/original/branding/omnis-logo-v2.webp" alt="" loading="lazy" decoding="async" className="fin-logo" />} />
            <Slot n="000" label="falta você" size="l" href={DISCORD_URL} />
          </div>
          <h2 id="fin-title" className="fin-h display">Complete o álbum.</h2>
          <p className="fin-lede">A conversa acontece no Discord. Ao vivo, toda semana — e no resto do tempo também.</p>
          <DiscordCTA size="xl">Entrar no Discord</DiscordCTA>
        </div>
      </section>
    </div>
  )
}

const GAME_STATE = { live: 'Ao vivo', open: 'Inscrições abertas', maintenance: 'Em manutenção' } as const

function GameSticker({ game, i }: { game: Game; i: number }) {
  const n = `E${i + 1}`
  const tilt = [-3, 2.5, -1.5, 2][i % 4]
  if (!game.href) return (
    <li className="es-item"><Slot n={n} size="l" label={<>{game.name}<small>{GAME_STATE[game.state]}</small></>} /></li>
  )
  const art = game.id === 'valorant'
    ? <Lenticular src={`${VID}/valorant_background_omnis.mp4`} poster={`${VID}/valorant_background_poster.jpg`} />
    : <img src={game.image} alt="" loading="lazy" decoding="async" />
  return (
    <li className="es-item">
      <Link to={game.href} viewTransition className="es-link" aria-label={`${game.name} — ${GAME_STATE[game.state]}`}>
        <Figurinha n={n} name={game.name} tone="ink" size="l" tilt={tilt} art={art} />
      </Link>
      <Tag tone={game.state === 'live' ? 'live' : 'line'}>{GAME_STATE[game.state]}</Tag>
    </li>
  )
}
