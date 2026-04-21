import React, { useState, useContext } from 'react'
import { LangContext } from '../App'

const SLIDER_KEYS = ['stress', 'energy', 'overthinking', 'sleep']
const SLIDER_COLORS = { stress: '#c084fc', energy: '#60a5fa', overthinking: '#f97316', sleep: '#34d399' }
const SLIDER_LOW  = { stress: 'calm', energy: 'drained', overthinking: 'clear', sleep: 'poor' }
const SLIDER_HIGH = { stress: 'max',  energy: 'full',    overthinking: 'spiral', sleep: 'solid' }
const MOODS = [
  { value: 1, symbol: '◻', key: 'flat' },
  { value: 2, symbol: '◈', key: 'low'  },
  { value: 3, symbol: '◉', key: 'ok'   },
  { value: 4, symbol: '◎', key: 'good' },
  { value: 5, symbol: '●', key: 'solid'},
]

export default function CheckIn({ onAnalyze, onBack }) {
  const { t } = useContext(LangContext)
  const [values, setValues] = useState({ stress: 50, energy: 50, overthinking: 50, sleep: 50 })
  const [mood, setMood] = useState(3)

  const sliderBg = (val, color) => {
    const p = val + '%'
    return `linear-gradient(to right, ${color}99 0%, ${color}99 ${p}, rgba(255,255,255,0.08) ${p}, rgba(255,255,255,0.08) 100%)`
  }

  return (
    <div className="screen animate-screen px-6 pt-12 pb-8">
      <button onClick={onBack} className="label-sm mb-8 flex items-center gap-2 hover:text-white/50 transition-colors">
        {t.back}
      </button>
      <p className="label-sm mb-2">{t.daily_checkin}</p>
      <h2 className="font-display text-2xl font-medium mb-8 leading-tight" style={{ color: 'rgba(255,255,255,0.88)' }}>
        {t.checkin_title}
      </h2>
      <div className="space-y-7 mb-8">
        {SLIDER_KEYS.map(key => {
          const color = SLIDER_COLORS[key]
          return (
            <div key={key}>
              <div className="flex justify-between items-baseline mb-3">
                <span className="font-display text-xs tracking-widest uppercase" style={{ color }}>{t[key]}</span>
                <span className="font-display text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{values[key]}</span>
              </div>
              <input type="range" min="0" max="100" value={values[key]}
                onChange={e => setValues(v => ({ ...v, [key]: Number(e.target.value) }))}
                className="w-full" style={{ background: sliderBg(values[key], color) }} />
              <div className="flex justify-between mt-1.5">
                <span className="font-display text-[9px] tracking-wider uppercase" style={{ color: 'rgba(255,255,255,0.2)' }}>{t[SLIDER_LOW[key]]}</span>
                <span className="font-display text-[9px] tracking-wider uppercase" style={{ color: 'rgba(255,255,255,0.2)' }}>{t[SLIDER_HIGH[key]]}</span>
              </div>
            </div>
          )
        })}
      </div>
      <div className="mb-8">
        <p className="label-sm mb-4">{t.mood}</p>
        <div className="flex gap-2 justify-between">
          {MOODS.map(m => (
            <button key={m.value} onClick={() => setMood(m.value)}
              className="flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl transition-all duration-200"
              style={{ background: mood === m.value ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)', border: `1px solid ${mood === m.value ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.06)'}` }}>
              <span className="text-base" style={{ color: mood === m.value ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.2)' }}>{m.symbol}</span>
              <span className="font-display text-[9px] tracking-widest uppercase" style={{ color: mood === m.value ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.15)' }}>{t[m.key]}</span>
            </button>
          ))}
        </div>
      </div>
      <button onClick={() => onAnalyze({ ...values, mood })} className="btn-primary"
        style={{ background: 'rgba(255,255,255,0.92)', color: '#07080d' }}>
        {t.analyze}
      </button>
    </div>
  )
}
