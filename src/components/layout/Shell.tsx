import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { PhiMark, Wordmark } from '../brand/Brand'
import { DemoBadge, DiscordCTA } from '../ui/ui'
import { brtDay, brtMonthShort, brtTime, getCommunity, getStageStatus, getTickerPhrases, getUpcoming } from '../../data'
import { scrollToTop, startSmoothScroll } from '../../lib/motion'
import { AuthDialog, useAuthDialog } from '../auth/AuthDialog'
import '../album/album.css'
import './layout.css'

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/comunidade', label: 'Comunidade' },
  { to: '/debates', label: 'Debates' },
  { to: '/esports', label: 'Esports' },
  { to: '/curtos', label: 'Curtos' },
]

export function Shell() {
  const { pathname } = useLocation()
  const [menu, setMenu] = useState(false)
  const auth = useAuthDialog()

  useEffect(() => { startSmoothScroll() }, [])
  useEffect(() => { setMenu(false); scrollToTop() }, [pathname])

  return (
    <>
      <a href="#conteudo" className="skip">Pular para o conteúdo</a>
      <Header menuOpen={menu} onMenu={() => setMenu((v) => !v)} onAccount={auth.open} />
      <MobileMenu open={menu} onClose={() => setMenu(false)} />
      <main id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <AuthDialog ref={auth.ref} />
    </>
  )
}

function Header({ menuOpen, onMenu, onAccount }: { menuOpen: boolean; onMenu: () => void; onAccount: () => void }) {
  const [hidden, setHidden] = useState(false)
  const last = useRef(0)
  const stage = getStageStatus()

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > 240 && y > last.current && !menuOpen)
      last.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [menuOpen])

  return (
    <header className="hdr" data-hidden={hidden}>
      <div className="hdr-bar wrap">
        <Link to="/" viewTransition className="hdr-logo" aria-label="OMNIS — início">
          <Wordmark title="OMNIS" />
        </Link>
        <nav className="hdr-nav" aria-label="Principal">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} viewTransition className="hdr-tab">{n.label}</NavLink>
          ))}
        </nav>
        <div className="hdr-right">
          <NavLink to="/calls" viewTransition className="hdr-tab hdr-calls" data-live={stage.state === 'live'}>
            <i aria-hidden="true" />Calls{stage.state === 'live' && <span className="sr-only"> — palco ao vivo</span>}
          </NavLink>
          <DiscordCTA className="hdr-cta">Discord</DiscordCTA>
          <button type="button" className="hdr-acct" aria-label="Abrir conta OMNIS" aria-haspopup="dialog" onClick={onAccount}>
            <PhiMark />
          </button>
          <button type="button" className="hdr-burger" aria-expanded={menuOpen} aria-controls="menu-mobile" onClick={onMenu}>
            <span className="sr-only">{menuOpen ? 'Fechar menu' : 'Abrir menu'}</span>
            <i aria-hidden="true" /><i aria-hidden="true" />
          </button>
        </div>
      </div>
      <Ticker />
    </header>
  )
}

/** Sticker strip: the community's catchphrases as little stickers, the next debate first. */
function Ticker() {
  const next = getUpcoming()[0]
  const d = next && new Date(next.startsAt)
  const items: [string, boolean][] = [
    ...(d ? [[`Próximo debate · ${brtDay(d)} ${brtMonthShort(d)} · ${brtTime(d)}`, true] as [string, boolean]] : []),
    ...getTickerPhrases().map((t) => [t, false] as [string, boolean]),
  ]
  const row = (hidden: boolean) => (
    <ul className="tk-row" aria-hidden={hidden || undefined}>
      {items.map(([t, hot], i) => <li key={i} className="tk-chip" data-hot={hot || undefined}>{t}</li>)}
    </ul>
  )
  return (
    <div className="tk" role="marquee" aria-label="Avisos da OMNIS">
      <div className="tk-track">{row(false)}{row(true)}</div>
    </div>
  )
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.documentElement.style.overflow = '' }
  }, [open, onClose])

  return (
    <div id="menu-mobile" className="mm" data-open={open} inert={!open} data-surface="ink">
      <nav aria-label="Menu">
        <ol>
          {[...NAV, { to: '/calls', label: 'Calls' }].map((n, i) => (
            <li key={n.to} style={{ ['--i' as string]: i }}>
              <NavLink to={n.to} end={n.to === '/'} viewTransition onClick={onClose}>
                <small className="num">{String(i + 1).padStart(2, '0')}</small>{n.label}
              </NavLink>
            </li>
          ))}
        </ol>
      </nav>
      <DiscordCTA size="lg">Entrar no Discord</DiscordCTA>
    </div>
  )
}

/** Back cover. */
function Footer() {
  const c = getCommunity()
  return (
    <footer className="ft" data-surface="paper">
      <div className="wrap ft-in">
        <div className="ft-brand">
          <Wordmark title="OMNIS" className="ft-mark" />
          <p className="ft-claim"><em>Toda boa conversa</em> começa com uma pergunta.</p>
        </div>
        <nav className="ft-nav" aria-label="Rodapé">
          <div>
            <h2 className="ft-h">Páginas</h2>
            <ul>{[...NAV, { to: '/calls', label: 'Calls' }].map((n) => <li key={n.to}><Link to={n.to} viewTransition>{n.label}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className="ft-h">Redes</h2>
            <ul>{c.socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
          </div>
          <div>
            <h2 className="ft-h">OMNIS</h2>
            <ul>
              <li><a href="https://omnis.gg/privacy-policy" target="_blank" rel="noopener noreferrer">Privacidade</a></li>
              <li><a href="https://omnis.gg/terms-of-service" target="_blank" rel="noopener noreferrer">Termos</a></li>
              <li><a href="mailto:support@omnis.gg">support@omnis.gg</a></li>
            </ul>
          </div>
        </nav>
        <div className="ft-base">
          <span>© {new Date().getFullYear()} OMNIS®</span>
          <span>Demonstração não oficial de redesign</span>
          <DemoBadge provenance={{ source: 'snapshot', capturedAt: '2026-12-06' }} />
        </div>
      </div>
    </footer>
  )
}
