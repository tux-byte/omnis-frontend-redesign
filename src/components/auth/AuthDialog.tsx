import { forwardRef, useCallback, useRef, useState } from 'react'
import { PhiMark } from '../brand/Brand'
import { DiscordCTA } from '../ui/ui'
import './auth.css'

/**
 * Account dialog — DEMO ONLY (D-007). Mirrors the original layout (Entrar / Criar conta, Discord OAuth)
 * but collects nothing: inputs are disabled and no request is sent.
 * Minimal version by Claude Code; T-025 (Codex) may refine.
 */
export function useAuthDialog() {
  const ref = useRef<HTMLDialogElement>(null)
  const open = useCallback(() => ref.current?.showModal(), [])
  return { ref, open }
}

export const AuthDialog = forwardRef<HTMLDialogElement>(function AuthDialog(_, ref) {
  const [tab, setTab] = useState<'in' | 'up'>('in')
  const close = (e: React.MouseEvent<HTMLElement>) => e.currentTarget.closest('dialog')?.close()
  return (
    <dialog ref={ref} className="auth" aria-labelledby="auth-title" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
      <div className="auth-in">
        <button type="button" className="auth-x" aria-label="Fechar" onClick={close}>×</button>
        <PhiMark className="auth-mark" />
        <h2 id="auth-title">Conta <em>OMNIS</em></h2>
        <div className="auth-tabs" role="tablist" aria-label="Acesso">
          <button type="button" role="tab" aria-selected={tab === 'in'} onClick={() => setTab('in')}>Entrar</button>
          <button type="button" role="tab" aria-selected={tab === 'up'} onClick={() => setTab('up')}>Criar conta</button>
        </div>
        <p className="auth-note" role="note">
          <strong>Demonstração.</strong> Nenhuma credencial é coletada aqui. No site oficial, a conta OMNIS
          libera inscrições em esports, chamadas e curtos.
        </p>
        <form className="auth-form" onSubmit={(e) => e.preventDefault()} aria-describedby="auth-title">
          <label>E-mail ou @usuário<input type="text" name="login" disabled placeholder="desativado na demo" autoComplete="off" /></label>
          {tab === 'up' && <label>@usuário<input type="text" name="handle" disabled placeholder="desativado na demo" autoComplete="off" /></label>}
          <label>Senha<input type="password" name="password" disabled placeholder="••••••••" autoComplete="off" /></label>
          <button type="submit" className="btn btn-paper btn-md" disabled>{tab === 'in' ? 'Entrar' : 'Criar conta'}</button>
        </form>
        <div className="auth-or"><span>ou</span></div>
        <DiscordCTA size="lg" className="auth-discord">Continuar com Discord</DiscordCTA>
      </div>
    </dialog>
  )
})
