import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { SectionHeader } from '../components/SectionHeader'
import { Button } from '../components/Button'
import { supabase, isDemoMode } from '../lib/supabase'

const TRUST_ITEMS = [
  'Data secure',
  'Built in India',
  'Setup in 5 minutes',
  'Zero fees for 12 months',
]

export function CTA() {
  const [email, setEmail]   = useState('')
  const [role, setRole]     = useState('retailer')
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errMsg, setErrMsg] = useState('')
  const [ref, visible]      = useInView()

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
        // Handle duplicate email gracefully
        if (error.code === '23505') {
          setStatus('success') // already on the list is fine
          return
        }
        throw error
      }

      setStatus('success')
      setEmail('')
    } catch (err) {
      console.error('Waitlist insert error:', err)
      if (isDemoMode) {
        // In demo mode (no Supabase config), show success anyway for pitches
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
      className="relative py-32 px-[5%] overflow-hidden bg-gradient-to-b from-[#0d1220] to-[#080c14] text-center"
      ref={ref}
    >
      {/* Ambient glow */}
      <div
        className="orb"
        style={{
          width: 700, height: 500,
          left: '50%', top: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(ellipse, rgba(59,140,248,0.14) 0%, transparent 70%)',
        }}
      />
      <div
        className="orb"
        style={{
          width: 400, height: 400,
          right: '-80px', bottom: '0',
          background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[680px] mx-auto">
        <div className={`fade-up ${visible ? 'visible' : ''}`}>
          <div className="section-tag mx-auto w-fit mb-5">Early Access</div>

          <SectionHeader
            tag={null}
            title={
              <>
                Stop Leaving Money<br />
                <span
                  style={{
                    background: 'linear-gradient(135deg, #3b8cf8, #06b6d4)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  on the Table.
                </span>
              </>
            }
            subtitle={
              <>
                Join 400+ retailers already buying direct. Early members get{' '}
                <strong className="text-gold font-semibold">zero platform fees</strong> for 12 months.
              </>
            }
            center
          />
        </div>

        {/* Form */}
        {status !== 'success' ? (
          <form
            onSubmit={handleSubmit}
            className={`flex flex-col sm:flex-row gap-3 mt-10 fade-up delay-1 ${visible ? 'visible' : ''}`}
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="
                flex-1 min-w-0 px-5 py-3.5 rounded-xl text-sm text-white
                bg-white/[0.06] border border-white/[0.1]
                placeholder:text-white/30
                focus:outline-none focus:border-blue/60 focus:bg-blue/[0.06]
                focus:shadow-[0_0_0_3px_rgba(59,140,248,0.12)]
                transition-all duration-200
              "
            />

            <select
              value={role}
              onChange={e => setRole(e.target.value)}
              className="
                px-4 py-3.5 rounded-xl text-sm text-white/60
                bg-white/[0.06] border border-white/[0.1]
                focus:outline-none focus:border-blue/60
                transition-all duration-200 cursor-pointer
                appearance-none
              "
            >
              <option value="retailer">I'm a Retailer</option>
              <option value="brand">I'm a Brand</option>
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
          <div className={`mt-10 px-6 py-5 rounded-2xl bg-emerald/[0.08] border border-emerald/25 text-emerald font-semibold space-y-3 fade-up ${visible ? 'visible' : ''}`}>
            <p>You're on the list! We'll email your private access link shortly.</p>
            <a
              href="#demo-dashboard"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-emerald text-[#0b101d] font-semibold"
            >
              View Retailer Demo Dashboard
            </a>
          </div>
        )}

        {/* Error message */}
        {status === 'error' && errMsg && (
          <p className="text-crimson text-sm mt-3">{errMsg}</p>
        )}

        <p className={`text-white/25 text-xs mt-4 fade-up delay-2 ${visible ? 'visible' : ''}`}>
          No credit card required. No spam. Unsubscribe anytime.
        </p>

        {/* Trust row */}
        <div className={`flex flex-wrap items-center justify-center gap-6 mt-10 fade-up delay-3 ${visible ? 'visible' : ''}`}>
          {TRUST_ITEMS.map((item, i) => (
            <span key={i} className="text-white/35 text-xs font-medium">{item}</span>
          ))}
        </div>

        {isDemoMode && (
          <p className="text-white/20 text-[0.7rem] mt-6">
            Demo mode - add VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY to .env to enable real data capture.
          </p>
        )}
      </div>
    </section>
  )
}
