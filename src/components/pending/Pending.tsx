import { PhiMark } from '../brand/Brand'
import { ButtonLink, DiscordCTA } from '../ui/ui'
import './pending.css'

/** Temporary in-brand page for routes owned by another task (see docs/TASKS.md). Replace, do not extend. */
export function Pending({ eyebrow, title, question, task }: { eyebrow: string; title: string; question: string; task: string }) {
  return (
    <section className="pend wrap">
      <PhiMark className="pend-mark" />
      <p className="label pend-eb">{eyebrow}</p>
      <h1 className="display pend-h">{title}</h1>
      <p className="pend-q"><em>{question}</em></p>
      <p className="pend-note">Página em reconstrução nesta demonstração ({task}). No site oficial ela já funciona.</p>
      <div className="pend-cta">
        <DiscordCTA size="lg" />
        <ButtonLink to="/debates">Ver debates</ButtonLink>
      </div>
    </section>
  )
}
