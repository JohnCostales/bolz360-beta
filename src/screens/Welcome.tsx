import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Button } from '../components/Button.tsx'
import { Header } from '../components/Header.tsx'
import { Logo } from '../components/Logo.tsx'
import { enterAsGuest, guestAllowed, sendMagicLink } from '../lib/auth.ts'
import { supabase } from '../lib/supabase.ts'

/*
  Welcome and sign-up (Spec p.6, DESIGN_GUIDELINES.md section 8).

  Sign up:  wall > email > 18+ > house rules > link sent
  Log in:   wall > email > link sent

  18+ and house rules are separate, explicit taps and are never pre-ticked.
  v1 prototype signs in by email magic link only; Google and Apple come later.
*/

type Mode = 'signup' | 'login' | 'guest'
type Step = 'wall' | 'email' | 'age' | 'under18' | 'rules' | 'sent'

export function Welcome() {
  const [mode, setMode] = useState<Mode>('signup')
  const [step, setStep] = useState<Step>('wall')
  const [email, setEmail] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Move focus to the new step's heading so keyboard and screen-reader fans follow along.
  const headingRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (step !== 'wall') headingRef.current?.focus()
  }, [step])

  function start(nextMode: Mode) {
    setMode(nextMode)
    setError(null)
    setStep(nextMode === 'guest' ? 'age' : 'email')
  }

  async function send() {
    setSending(true)
    setError(null)
    if (mode === 'guest') {
      // On success the auth listener in App.tsx swaps this screen out.
      const result = await enterAsGuest()
      setSending(false)
      if (!result.ok) setError(result.message)
      return
    }
    const result = await sendMagicLink(email.trim(), mode === 'signup' ? 'signup' : 'login')
    setSending(false)
    if (result.ok) setStep('sent')
    else setError(result.message)
  }

  function submitEmail(event: FormEvent) {
    event.preventDefault()
    if (mode === 'signup') {
      setError(null)
      setStep('age')
    } else {
      void send()
    }
  }

  if (step === 'wall') return <Wall onStart={start} />

  return (
    <div className="min-h-dvh bg-concrete">
      <Header />
      <main className="mx-auto max-w-app px-4 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        <div className="border-2 border-tarmac bg-chalk p-5">
          {step === 'email' && (
            <form onSubmit={submitEmail} noValidate={false}>
              <StepHeading ref={headingRef} step={mode === 'signup' ? '1 of 3' : undefined}>
                {mode === 'signup' ? 'Your email' : 'Log in'}
              </StepHeading>
              <p className="mt-2">
                {mode === 'signup'
                  ? 'We email you a link to get in. No password to remember.'
                  : 'Enter the email you signed up with. We email you a link to get back in.'}
              </p>
              <label htmlFor="email" className="label mt-6 block">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-describedby={error ? 'form-error' : undefined}
                className={`mt-2 block h-12 w-full bg-chalk px-3 text-[16px] ${error ? 'border-4' : 'border-2'} border-tarmac`}
              />
              <ErrorLine message={error} />
              <Button type="submit" className="mt-6" disabled={sending}>
                {mode === 'signup' ? 'Next' : sending ? 'Sending' : 'Send link'}
              </Button>
              <Button variant="outline" className="mt-3" onClick={() => setStep('wall')}>
                Back
              </Button>
            </form>
          )}

          {step === 'age' && (
            <>
              <StepHeading ref={headingRef} step={mode === 'guest' ? '1 of 2' : '2 of 3'}>
                Are you 18 or over?
              </StepHeading>
              <p className="mt-2">Bolz 360 is for adults only. You talk live, on camera or by voice, with other fans.</p>
              <Button className="mt-6" onClick={() => setStep('rules')}>
                I am 18 or over
              </Button>
              <Button variant="outline" className="mt-3" onClick={() => setStep('under18')}>
                I am under 18
              </Button>
            </>
          )}

          {step === 'under18' && (
            <>
              <StepHeading ref={headingRef}>18 and over only</StepHeading>
              <p className="mt-2">Bolz 360 is only for fans aged 18 or over, so you cannot sign up.</p>
              <Button variant="outline" className="mt-6" onClick={() => setStep('wall')}>
                Back to start
              </Button>
            </>
          )}

          {step === 'rules' && (
            <>
              <StepHeading ref={headingRef} step={mode === 'guest' ? '2 of 2' : '3 of 3'}>
                House rules
              </StepHeading>
              <ul className="mt-4 border-t-2 border-tarmac">
                {HOUSE_RULES.map((rule) => (
                  <li key={rule.title} className="border-b-2 border-tarmac py-3">
                    <p className="font-bold">{rule.title}</p>
                    <p className="text-small">{rule.detail}</p>
                  </li>
                ))}
              </ul>
              <ErrorLine message={error} />
              <Button className="mt-6" disabled={sending} onClick={() => void send()}>
                {sending ? (mode === 'guest' ? 'Signing in' : 'Sending') : 'I accept'}
              </Button>
              <Button variant="outline" className="mt-3" onClick={() => setStep('wall')}>
                I do not accept
              </Button>
            </>
          )}

          {step === 'sent' && (
            <>
              <StepHeading ref={headingRef}>Check your email</StepHeading>
              <p className="mt-2">
                We sent a link to <strong className="break-all">{email.trim()}</strong>. Open it on this device to get in.
              </p>
              <p className="mt-2 text-small">
                {mode === 'login'
                  ? 'No email after a minute? Check the address is the one you signed up with, and look in your spam folder.'
                  : 'No email after a minute? Check the address and look in your spam folder.'}
              </p>
              <Button variant="outline" className="mt-6" onClick={() => setStep('email')}>
                Use another email
              </Button>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

/* Draft wording, built from the Spec's safety rules (p.8). Needs the founders' sign-off. */
const HOUSE_RULES = [
  { title: 'Banter, yes.', detail: 'Abuse, racism and hate, no.' },
  { title: 'Real fans, real faces.', detail: 'Your own name, your own photo, your club. No anonymous accounts.' },
  { title: 'Corners are never recorded.', detail: 'Nothing from a Corner is saved or shared. Do not record one yourself.' },
  { title: 'Three strikes means a ban.', detail: 'Reports are reviewed within 24 hours.' },
]

/** The brand at full volume: Tarmac wall, logo, tagline, one sticker, one main action. */
function Wall({ onStart }: { onStart: (mode: Mode) => void }) {
  return (
    <div className="on-dark flex min-h-dvh flex-col bg-tarmac text-chalk">
      {!supabase && (
        <p role="status" className="border-b-2 border-chalk px-4 py-2 text-small">
          Not connected to Supabase. Copy .env.example to .env.local, add the project URL and publishable key, then restart.
        </p>
      )}
      <div aria-hidden="true" className="fence relative min-h-40 flex-1">
        <span className="absolute bottom-6 right-6 -rotate-4 bg-spray px-3 py-1 font-sticker text-[20px] leading-7 text-tarmac">
          Everyone gets a touch.
        </span>
      </div>
      <main className="mx-auto w-full max-w-app border-t-2 border-chalk px-4 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))]">
        <Logo size={44} />
        <h1 className="mt-6 font-display text-display uppercase">Your club. Your crew. Your voice.</h1>
        <p className="mt-3">Football talk with real fans, face to face, any time.</p>
        <Button className="mt-8" onClick={() => onStart('signup')}>
          Sign up
        </Button>
        <Button variant="onColour" className="mt-3" onClick={() => onStart('login')}>
          Log in
        </Button>
        {guestAllowed && (
          <button
            type="button"
            className="mt-4 text-small font-bold underline underline-offset-4"
            onClick={() => onStart('guest')}
          >
            Prototype: skip email, go straight in
          </button>
        )}
        <p className="mt-4 text-small">18 and over only.</p>
      </main>
    </div>
  )
}

function StepHeading({
  children,
  step,
  ref,
}: {
  children: ReactNode
  step?: string
  ref: React.Ref<HTMLHeadingElement>
}) {
  return (
    <>
      {step && <p className="label mb-2">Step {step}</p>}
      <h1 ref={ref} tabIndex={-1} className="font-display text-title uppercase outline-none">
        {children}
      </h1>
    </>
  )
}

function ErrorLine({ message }: { message: string | null }) {
  return (
    <p id="form-error" role="alert" className="mt-2 text-small font-bold empty:hidden">
      {message}
    </p>
  )
}
