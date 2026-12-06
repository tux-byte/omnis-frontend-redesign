import { Slot } from '../components/album/Figurinha'
import { ButtonLink, DiscordCTA } from '../components/ui/ui'
import '../components/album/album.css'
import '../components/pending/pending.css'

export function Component() {
  return (
    <section className="pend wrap" aria-labelledby="nf-title">
      <Slot n="404" label="figurinha não encontrada" size="l" className="pend-slot" />
      <div className="pend-text">
        <h1 id="nf-title" className="pend-h">Aporia.</h1>
        <p className="pend-q"><em>Você chegou a um lugar sem resposta.</em></p>
        <p className="pend-note">Em grego, aporia é o impasse que obriga a pensar de novo. Esta página não existe — mas a conversa continua.</p>
        <div className="pend-cta">
          <ButtonLink to="/" tone="paper" size="lg">Voltar ao início</ButtonLink>
          <DiscordCTA size="lg" tone="line" />
        </div>
      </div>
    </section>
  )
}
