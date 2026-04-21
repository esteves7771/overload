import React, { useContext, useEffect, useRef } from 'react'
import { LangContext } from '../App'
import { ACTION_DEFS } from '../utils/stateDetection'
import { STATE_CONTENT, STATE_WEATHER } from '../stateLabels'

// ── Rain animation ────────────────────────────────────────────────
function RainCanvas() {
  const canvasRef = useRef(null)
  const raf = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let drops = []

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()

    // Seed drops
    for (let i = 0; i < 55; i++) {
      drops.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        len: Math.random() * 14 + 8,
        speed: Math.random() * 1.8 + 0.8,
        opacity: Math.random() * 0.18 + 0.04,
        width: Math.random() * 0.6 + 0.3,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      drops.forEach(d => {
        ctx.beginPath()
        ctx.moveTo(d.x, d.y)
        ctx.lineTo(d.x - 1, d.y + d.len)
        ctx.strokeStyle = `rgba(147, 197, 253, ${d.opacity})`
        ctx.lineWidth = d.width
        ctx.stroke()
        d.y += d.speed
        if (d.y > canvas.height + d.len) {
          d.y = -d.len
          d.x = Math.random() * canvas.width
        }
      })
      raf.current = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(raf.current)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}

// ── Sun rays animation ────────────────────────────────────────────
function SunCanvas() {
  const canvasRef = useRef(null)
  const raf = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let t = 0

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()

    const NUM_RAYS = 8
    const cx = canvas.width * 0.75
    const cy = 60

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      t += 0.004

      // Soft glow behind sun
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 80)
      glow.addColorStop(0, 'rgba(251,191,36,0.12)')
      glow.addColorStop(1, 'rgba(251,191,36,0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(cx, cy, 80, 0, Math.PI * 2)
      ctx.fill()

      // Sun core
      const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, 16)
      core.addColorStop(0, 'rgba(253,224,71,0.22)')
      core.addColorStop(1, 'rgba(251,191,36,0)')
      ctx.fillStyle = core
      ctx.beginPath()
      ctx.arc(cx, cy, 16, 0, Math.PI * 2)
      ctx.fill()

      // Rotating rays
      for (let i = 0; i < NUM_RAYS; i++) {
        const angle = (i / NUM_RAYS) * Math.PI * 2 + t
        const len = 38 + Math.sin(t * 2 + i) * 6
        const x1 = cx + Math.cos(angle) * 20
        const y1 = cy + Math.sin(angle) * 20
        const x2 = cx + Math.cos(angle) * (20 + len)
        const y2 = cy + Math.sin(angle) * (20 + len)
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.strokeStyle = `rgba(253,224,71,${0.06 + Math.sin(t + i) * 0.02})`
        ctx.lineWidth = 1.5
        ctx.stroke()
      }

      // Subtle warm particles drifting up
      ctx.fillStyle = 'rgba(253,224,71,0.06)'
      for (let i = 0; i < 6; i++) {
        const px = cx - 40 + (i * 16) + Math.sin(t + i * 1.3) * 8
        const py = cy + 30 + Math.sin(t * 0.7 + i) * 20
        ctx.beginPath()
        ctx.arc(px, py, 1.5, 0, Math.PI * 2)
        ctx.fill()
      }

      raf.current = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(raf.current)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}

// ── Mist animation ────────────────────────────────────────────────
function MistCanvas() {
  const canvasRef = useRef(null)
  const raf = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let t = 0

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      t += 0.003

      for (let i = 0; i < 4; i++) {
        const x = (canvas.width * 0.2 * i) + Math.sin(t + i * 1.2) * 30
        const y = canvas.height * 0.3 + Math.cos(t * 0.7 + i) * 20
        const r = ctx.createRadialGradient(x, y, 0, x, y, 120)
        r.addColorStop(0, `rgba(148,163,184,${0.04 + Math.sin(t + i) * 0.01})`)
        r.addColorStop(1, 'rgba(148,163,184,0)')
        ctx.fillStyle = r
        ctx.beginPath()
        ctx.ellipse(x, y, 160, 60, 0, 0, Math.PI * 2)
        ctx.fill()
      }

      raf.current = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(raf.current)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}

// ── Weather overlay selector ──────────────────────────────────────
function WeatherOverlay({ stateId }) {
  const weather = STATE_WEATHER[stateId]
  if (weather === 'rain') return <RainCanvas />
  if (weather === 'sun')  return <SunCanvas />
  if (weather === 'mist') return <MistCanvas />
  return null
}

// ── Result screen ─────────────────────────────────────────────────
export default function Result({ state, checkIn, onAction, onBack }) {
  const { lang, t } = useContext(LangContext)

  const sc = STATE_CONTENT[lang]?.[state.id] ?? STATE_CONTENT.EN[state.id]
  const label   = sc?.label   ?? state.label
  const desc    = sc?.desc    ?? state.description
  const tip     = sc?.tip     ?? state.tip
  const insight = sc?.insight ?? ''

  const actions = state.actions.map(id => ACTION_DEFS[id])
  const actionLabels = {
    reduce:   { label: t.reduce_load,   sub: t.reduce_sub,   icon: '↓' },
    reset:    { label: t.reset_mode,    sub: t.reset_sub,    icon: '◌' },
    continue: { label: t.continue_mode, sub: t.continue_sub, icon: '→' },
  }

  return (
    <div className="screen animate-screen px-6 pt-12 pb-10" style={{ position: 'relative' }}>
      {/* Weather animation — behind content */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
        <WeatherOverlay stateId={state.id} />
      </div>

      {/* All content above weather layer */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <button onClick={onBack} className="label-sm mb-8 flex items-center gap-2 hover:text-white/50 transition-colors">
          {t.back}
        </button>

        {/* Badge */}
        <div className="mb-2">
          <span className="inline-block px-3 py-1 rounded-lg font-display text-[10px] tracking-[0.25em] uppercase"
            style={{ background: state.cardBg, border: `1px solid ${state.cardBorder}`, color: state.accentColor }}>
            {state.emoji} {label}
          </span>
        </div>

        <p className="font-body text-xl font-light leading-relaxed mb-2" style={{ color: 'rgba(255,255,255,0.85)' }}>{desc}</p>
        <p className="font-display text-xs mb-10" style={{ color: state.accentColor, opacity: 0.85 }}>{tip}</p>

        {/* Readings */}
        <div className="rounded-2xl p-5 mb-5" style={{ background: state.cardBg, border: `1px solid ${state.cardBorder}` }}>
          <p className="label-sm mb-4">{t.your_readings}</p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: t.stress,       value: checkIn.stress,       color: '#c084fc' },
              { label: t.energy,       value: checkIn.energy,       color: '#60a5fa' },
              { label: t.overthinking, value: checkIn.overthinking, color: '#f97316' },
              { label: t.sleep,        value: checkIn.sleep,        color: '#34d399' },
            ].map(({ label, value, color }) => (
              <div key={label}>
                <div className="flex justify-between mb-1.5">
                  <span className="font-display text-[9px] tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.35)' }}>{label}</span>
                  <span className="font-display text-[9px]" style={{ color }}>{value}</span>
                </div>
                <div className="h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${value}%`, background: color, opacity: 0.75 }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Insight */}
        <div className="px-4 py-4 rounded-xl mb-8" style={{ background: 'rgba(255,255,255,0.03)', borderLeft: `2px solid ${state.accentColor}55` }}>
          <p className="font-display text-[9px] tracking-widest uppercase mb-2" style={{ color: 'rgba(255,255,255,0.25)' }}>{t.research_insight}</p>
          <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{insight}</p>
        </div>

        {/* Actions */}
        <p className="label-sm mb-3">{t.recommended}</p>
        <div className="space-y-3">
          {actions.map((action, i) => {
            const al = actionLabels[action.id] || { label: action.label, sub: action.sub, icon: action.icon }
            return (
              <button key={action.id} onClick={() => onAction(action.id)}
                className="w-full text-left px-5 py-4 rounded-2xl active:scale-95 transition-all duration-200"
                style={{ background: i === 0 ? state.cardBg : 'rgba(255,255,255,0.03)', border: `1px solid ${i === 0 ? state.cardBorder : 'rgba(255,255,255,0.07)'}` }}>
                <div className="flex items-center gap-4">
                  <span className="text-lg font-display" style={{ color: i === 0 ? state.accentColor : 'rgba(255,255,255,0.2)' }}>{al.icon}</span>
                  <div className="flex-1">
                    <p className="font-display text-sm tracking-wider uppercase mb-0.5" style={{ color: 'rgba(255,255,255,0.8)' }}>{al.label}</p>
                    <p className="font-body text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{al.sub}</p>
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.2)' }}>→</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
