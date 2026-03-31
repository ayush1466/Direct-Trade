import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { SectionHeader } from '../components/SectionHeader'
import { Button } from '../components/Button'
import { supabase, isDemoMode } from '../lib/supabase'

const TRUST_ITEMS = [
  'Built for Indian stores and brands',
  'Role-based dashboards',
  'Setup in minutes',
  'Prototype access available',
]

export function CTA() {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('retailer')
  const [status, setStatus] = useState('idle')
  const [errMsg, setErrMsg] = useState('')
  const [ref, visible] = useInView()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || !email.includes('@')) {
      setErrMsg('Please enter a valid email address.')
      setStatus('error')
      return
    }

    setStatus('loading')
    setErrMsg('')

    try {
      const { error } = await supabase
        .from('waitlist')
        .insert([{ email, role, created_at: new Date().toISOString() }])

      if (error) {
        if (error.code === '23505') {
          setStatus('success')
          return
        }
        throw error
      }

      setStatus('success')
      setEmail('')
    } catch (err) {
      console.error('Waitlist insert error:', err)
      if (isDemoMode) {
        setStatus('success')
      } else {
        setErrMsg('Something went wrong. Please try again.')
        setStatus('error')
      }
    }
  }

  return (
    <section
      id="cta"
      className="relative overflow-hidden px-[5%] py-32 text-center"
      ref={ref}
    >
      <div
        className="orb"
        style={{
          width: 700,
          height: 500,
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(ellipse, rgba(59,130,246,0.14) 0%, transparent 70%)',
        }}
      />
      <div
        className="orb"
        style={{
          width: 400,
          height: 400,
          right: '-80px',
          bottom: '0',
          background: 'radial-gradient(circle, rgba(14,165,233,0.1) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[720px] rounded-[34px] border border-slate-200 bg-white/90 px-6 py-12 shadow-[0_32px_90px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:px-10">
        <div className={`fade-up ${visible ? 'visible' : ''}`}>
          <div className="section-tag mx-auto mb-5 w-fit">Early Access</div>

          <SectionHeader
            tag={null}
            title={
              <>
                See If DirectTrade Fits
                <br />
                <span className="text-blue">Your Store or Brand</span>
              </>
            }
            subtitle="Join early access to explore how DirectTrade helps stores buy daily-use products more directly and helps brands manage store demand from one platform."
            center
          />
        </div>

        {status !== 'success' ? (
          <form
            onSubmit={handleSubmit}
            className={`mt-10 flex flex-col gap-3 sm:flex-row fade-up delay-1 ${visible ? 'visible' : ''}`}
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm text-slate-900
                placeholder:text-slate-400
                transition-all duration-200
                focus:border-blue/50 focus:bg-white focus:outline-none focus:shadow-[0_0_0_4px_rgba(59,130,246,0.12)]
              "
            />

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="
                cursor-pointer appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-700
                transition-all duration-200 focus:border-blue/50 focus:outline-none
              "
            >
              <option value="retailer">I am a Retailer</option>
              <option value="brand">I am a Brand</option>
            </select>

            <Button
              type="submit"
              variant="primary"
              disabled={status === 'loading'}
              className="whitespace-nowrap"
            >
              {status === 'loading' ? 'Joining...' : 'Get Early Access'}
            </Button>
          </form>
        ) : (
          <div className={`mt-10 space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-5 font-semibold text-emerald-700 fade-up ${visible ? 'visible' : ''}`}>
            <p>You are on the list. We will share your private access link shortly.</p>
            <a
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald px-4 py-2 font-semibold text-white"
            >
              Open Interactive Demo Dashboard
            </a>
          </div>
        )}

        {status === 'error' && errMsg && (
          <p className="mt-3 text-sm text-crimson">{errMsg}</p>
        )}

        <p className={`mt-4 text-xs text-slate-500 fade-up delay-2 ${visible ? 'visible' : ''}`}>
          No credit card required. No spam. Unsubscribe anytime.
        </p>

        <div className={`mt-10 flex flex-wrap items-center justify-center gap-6 fade-up delay-3 ${visible ? 'visible' : ''}`}>
          {TRUST_ITEMS.map((item, i) => (
            <span key={i} className="text-xs font-medium text-slate-500">{item}</span>
          ))}
        </div>

        {isDemoMode && (
          <p className="mt-6 text-[0.7rem] text-slate-400">
            Demo mode - add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable real signup data.
          </p>
        )}
      </div>
    </section>
  )
}
