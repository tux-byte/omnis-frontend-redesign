import { Slot } from '../album/Figurinha'
import { ButtonLink, DiscordCTA } from '../ui/ui'
import '../album/album.css'
import './pending.css'

/** Temporary in-brand page for routes owned by another task (see docs/TASKS.md): an album page still to be filled. Replace, do not extend. */
export function Pending({ eyebrow, title, question }: { eyebrow: string; title: string; question: string; task?: string }) {
  return (
    <section className="pend wrap" aria-labelledby="pend-title">
      <Slot n="?" label={eyebrow} size="l" className="pend-slot" />
      <div className="pend-text">
        <h1 id="pend-title" className="pend-h">{title}</h1>
        <p className="pend-q"><em>{question}</em></p>
        <p className="pend-note">Página em reconstrução nesta demonstração. No site oficial ela já funciona.</p>
        <div className="pend-cta">
          <DiscordCTA size="lg" />
          <ButtonLink to="/debates" size="lg">Ver debates</ButtonLink>
        </div>
      </div>
    </section>
  )
}
