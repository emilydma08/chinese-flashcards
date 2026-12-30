import { useState } from 'react'
import { useProgress } from '../storage/useProgress.jsx'

function explain(error) {
  switch (error.code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'That email and password don’t match.'
    case 'auth/invalid-email':
      return 'Enter a valid email address.'
    case 'auth/network-request-failed':
      return 'You need to be online to sign in.'
    case 'auth/too-many-requests':
      return 'Too many tries. Wait a few minutes, then try again.'
    default:
      return `Something went wrong (${error.code ?? error.message}).`
  }
}

export default function SignIn() {
  const { store } = useProgress()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function run(action, success = '') {
    setBusy(true)
    setMessage('')
    try {
      await action()
      setMessage(success)
    } catch (error) {
      setMessage(explain(error))
    }
    setBusy(false)
  }

  return (
    <main className="wrap">
      <form
        className="card signin"
        onSubmit={(event) => {
          event.preventDefault()
          run(() => store.signIn(email, password))
        }}
      >
        <span className="stamp" aria-hidden="true">字</span>
        <h1>Chinese Flashcard</h1>
        <p className="sub">Sign in once on each device to keep your progress in sync.</p>
        <label>
          Email
          <input type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Password
          <input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <p className="formmessage" role="status">{message}</p>
        <button className="btn primary" type="submit" disabled={busy}>Sign in</button>
        <button
          className="textbtn"
          type="button"
          disabled={busy || !email}
          onClick={() => run(() => store.resetPassword(email), 'Check your email for a link to set a new password.')}
        >
          Forgot password?
        </button>
      </form>
    </main>
  )
}
