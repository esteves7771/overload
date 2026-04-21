import React, { useState, useEffect, useRef, useContext } from 'react'
import { LangContext } from '../App'

const TOTAL = 120
const PHASES_KEYS = [
  { labelKey: 'breathe_in',  duration: 4000 },
  { labelKey: 'hold',        duration: 2000 },
  { labelKey: 'breathe_out', duration: 6000 },
  { labelKey: 'hold',        duration: 2000 },
]

export default function Reset({ onDone }) {
  const { t } = useContext(LangContext)
  const [mode, setMode] = useState(null)
  const [phase, setPhase] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const [timeLeft, setTimeLeft] = useState(TOTAL)
  const timerRef = useRef(null)
  const phaseRef = useRef(null)

  useEffect(() => {
    if (!mode) return
    timerRef.current = setInterval(() => {
      setTimeLeft(t => { if (t <= 1) { clearInterval(timerRef.current); onDone(); return 0 } return t - 1 })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [mode])

  useEffect(() => {
    if (!mode || mode !== 'breathe') return
    setExpanded(phase === 0)
    phaseRef.current = setTimeout(() => setPhase(p => (p + 1) % PHASES_KEYS.length), PHASES_KEYS[phase].duration)
    return () => clearTimeout(phaseRef.current)
  }, [phase, mode])

  const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
  const currentPhase = PHASES_KEYS[phase]

  if (!mode) return (
    <div className="screen animate-screen flex flex-col px-6 pt-12 pb-10">
      <p className="label-sm mb-2">{t.reset_mode}</p>
      <h2 className="font-display text-2xl font-medium mb-2 leading-tight" style={{ color: 'rgba(255,255,255,0.88)' }}>
        {t.stop_input}<br />{t.let_reset}
      </h2>
      <p className="font-body text-sm mb-10" style={{ color: 'rgba(255,255,255,0.35)' }}>{t.no_decisions}</p>
      <div className="space-y-3 mb-8">
        {[
          { id: 'breathe', label: t.breathing_ex, sub: t.breathing_sub, icon: '◌', color: '#60a5fa' },
          { id: 'nothing', label: t.do_nothing,   sub: t.do_nothing_sub, icon: '◎', color: '#a78bfa' },
        ].map(m => (
          <button key={m.id} onClick={() => setMode(m.id)}
            className="w-full text-left px-5 py-5 rounded-2xl active:scale-95 transition-all duration-200"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="flex items-center gap-4">
              <span className="text-2xl" style={{ color: m.color }}>{m.icon}</span>
              <div>
                <p className="font-display text-sm tracking-wider uppercase mb-0.5" style={{ color: 'rgba(255,255,255,0.8)' }}>{m.label}</p>
                <p className="font-body text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{m.sub}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
      <div className="px-4 py-3 rounded-xl mb-8" style={{ background: 'rgba(255,255,255,0.03)', borderLeft: '2px solid rgba(96,165,250,0.4)' }}>
        <p className="font-body text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>{t.reset_science}</p>
      </div>
      <button onClick={onDone} className="btn-ghost">{t.skip}</button>
    </div>
  )

  if (mode === 'breathe') return (
    <div className="screen flex flex-col items-center justify-center px-6 pb-12"
      style={{ background: 'linear-gradient(160deg, #080d1f 0%, #07080d 100%)' }}>
      <div className="absolute top-12 right-6">
        <span className="font-display text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>{fmt(timeLeft)}</span>
      </div>
      <div className="relative flex items-center justify-center mb-14">
        {[300, 240, 180].map((base, i) => (
          <div key={i} className="absolute rounded-full transition-all"
            style={{ width: expanded ? base + 80 + 'px' : base + 'px', height: expanded ? base + 80 + 'px' : base + 'px', border: `1px solid rgba(96,165,250,${0.06 + i * 0.05})`, transitionDuration: currentPhase.duration + 'ms', transitionTimingFunction: 'ease-in-out' }} />
        ))}
        <div className="rounded-full flex items-center justify-center transition-all"
          style={{ width: expanded ? '140px' : '90px', height: expanded ? '140px' : '90px', background: expanded ? 'rgba(96,165,250,0.12)' : 'rgba(96,165,250,0.06)', border: '1px solid rgba(96,165,250,0.25)', transitionDuration: currentPhase.duration + 'ms', transitionTimingFunction: 'ease-in-out' }}>
          <div className="w-2 h-2 rounded-full" style={{ background: 'rgba(96,165,250,0.6)' }} />
        </div>
      </div>
      <p className="font-display text-xs tracking-[0.35em] uppercase mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>{t[currentPhase.labelKey]}</p>
      <button onClick={onDone} className="absolute bottom-10 font-display text-[10px] tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.15)' }}>{t.end_session}</button>
    </div>
  )

  return (
    <div className="screen flex flex-col items-center justify-center px-6 pb-12"
      style={{ background: 'linear-gradient(160deg, #0d0818 0%, #07080d 100%)' }}>
      <div className="absolute top-12 right-6">
        <span className="font-display text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>{fmt(timeLeft)}</span>
      </div>
      <div className="float-anim relative mb-16">
        <div className="w-40 h-40 rounded-full" style={{ background: 'radial-gradient(circle at 40% 40%, rgba(167,139,250,0.18), rgba(79,142,247,0.06) 60%, transparent)' }} />
        <div className="absolute inset-8 rounded-full pulse-slow" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.04), transparent)' }} />
      </div>
      <p className="font-display text-[9px] tracking-[0.45em] uppercase" style={{ color: 'rgba(255,255,255,0.15)' }}>{t.nothing_required}</p>
      <button onClick={onDone} className="absolute bottom-10 font-display text-[10px] tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.15)' }}>{t.end_session}</button>
    </div>
  )
}
