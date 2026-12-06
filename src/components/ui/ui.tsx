import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'
import { getCommunity } from '../../data'
import type { Provenance } from '../../data'
import './ui.css'

export const DISCORD_URL = getCommunity().discordUrl

type Size = 'md' | 'lg' | 'xl'

/** Primary conversion: always the axis gradient, always opens the official invite. */
export function DiscordCTA({ children = 'Entrar no Discord', size = 'md', className = '', ...rest }:
  AnchorHTMLAttributes<HTMLAnchorElement> & { size?: Size }) {
  return (
    <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className={`btn btn-axis btn-${size} ${className}`} {...rest}>
      <DiscordGlyph />
      <span>{children}</span>
      <span className="sr-only"> (abre o Discord em nova aba)</span>
      <Arrow />
    </a>
  )
}

export function ButtonLink({ children, variant = 'ghost', size = 'md', className = '', ...rest }:
  LinkProps & { variant?: 'ghost' | 'paper'; size?: Size }) {
  return (
    <Link viewTransition className={`btn btn-${variant} btn-${size} ${className}`} {...rest}>
      <span>{children}</span>
      <Arrow />
    </Link>
  )
}

export function Tag({ children, tone = 'line' }: { children: ReactNode; tone?: 'line' | 'thesis' | 'antithesis' | 'live' }) {
  return <span className={`tag tag-${tone}`}>{children}</span>
}

/** Marks where data comes from — required on every mock or snapshot block. */
export function DemoBadge({ provenance }: { provenance: Provenance | { source: 'mock' } }) {
  if (provenance.source === 'mock')
    return <span className="demo-badge" title="Dados fictícios criados para a demonstração">dados de demonstração</span>
  const d = new Date(provenance.capturedAt + 'T12:00:00-03:00').toLocaleDateString('pt-BR')
  return <span className="demo-badge" title="Dados públicos publicados pela OMNIS em omnis.gg">snapshot omnis.gg · {d}</span>
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function DiscordGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="1.15em" height="1.15em" aria-hidden="true" fill="currentColor">
      <path d="M19.6 5.3A16.6 16.6 0 0 0 15.5 4l-.5 1a15.3 15.3 0 0 0-6 0l-.5-1a16.5 16.5 0 0 0-4.1 1.3C1.8 9.2 1.1 13 1.4 16.7a16.7 16.7 0 0 0 5 2.5l1.1-1.7a10.8 10.8 0 0 1-1.7-.8l.4-.3a11.9 11.9 0 0 0 11.6 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.7a16.6 16.6 0 0 0 5-2.5c.4-4.3-.7-8-3-11.4ZM8.5 14.4c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm7 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z" />
    </svg>
  )
}
