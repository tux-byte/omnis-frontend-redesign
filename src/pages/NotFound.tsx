import { PhiMark } from '../components/brand/Brand'
import { ButtonLink, DiscordCTA } from '../components/ui/ui'
import '../components/pending/pending.css'

export function Component() {
  return (
    <section className="pend wrap" aria-labelledby="nf-title">
      <PhiMark className="pend-mark" />
      <p className="label pend-eb">Erro 404</p>
      <h1 id="nf-title" className="display pend-h">Aporia.</h1>
      <p className="pend-q"><em>Você chegou a um lugar sem resposta.</em></p>
      <p className="pend-note">Em grego, aporia é o impasse que obriga a pensar de novo. Esta página não existe — mas a conversa continua.</p>
      <div className="pend-cta">
        <ButtonLink to="/" variant="paper">Voltar ao início</ButtonLink>
        <DiscordCTA />
      </div>
    </section>
  )
}
