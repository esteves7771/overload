import React, { useContext } from 'react'
import { LangContext } from '../App'

const DAY_LABELS = { EN: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], PT: ['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'], ES: ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'], IT: ['Lun','Mar','Mer','Gio','Ven','Sab','Dom'], FR: ['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'] }
const STATE_COLORS = { overloaded: '#c084fc', fatigued: '#2dd4bf', understructured: '#60a5fa', stable: '#34d399' }
const STATE_LABELS = { EN: { overloaded: 'Overloaded', fatigued: 'Fatigued', understructured: 'Unstructured', stable: 'Stable' }, PT: { overloaded: 'Sobrecarregado', fatigued: 'Fatigado', understructured: 'Sem Estrutura', stable: 'Estável' }, ES: { overloaded: 'Sobrecargado', fatigued: 'Fatigado', understructured: 'Sin Estructura', stable: 'Estable' }, IT: { overloaded: 'Sovraccarico', fatigued: 'Affaticato', understructured: 'Non Strutturato', stable: 'Stabile' }, FR: { overloaded: 'Surchargé', fatigued: 'Fatigué', understructured: 'Non Structuré', stable: 'Stable' } }

function Bar({ value, color, maxH = 72 }) {
  const h = value != null ? Math.max(3, Math.round((value / 100) * maxH)) : 3
  return (
    <div className="flex flex-col items-center justify-end" style={{ height: maxH }}>
      <div className="w-full rounded-t" style={{ height: h, background: value != null ? color : 'rgba(255,255,255,0.06)', opacity: value != null ? 0.75 : 1 }} />
    </div>
  )
}

export default function Tracking({ history, onBack }) {
  const { lang, t } = useContext(LangContext)
  const today = new Date()
  const dayLabels = DAY_LABELS[lang] || DAY_LABELS.EN
  const stateLabels = STATE_LABELS[lang] || STATE_LABELS.EN

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today); d.setDate(today.getDate() - (6 - i))
    const entry = history.find(h => h.date === d.toDateString())
    const dow = d.getDay()
    return { label: dayLabels[dow === 0 ? 6 : dow - 1], entry, isToday: i === 6 }
  })

  const avg = key => {
    const vals = history.slice(-7).map(h => h[key]).filter(v => v != null)
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null
  }

  const stateCounts = history.slice(-7).reduce((acc, h) => { acc[h.state] = (acc[h.state] || 0) + 1; return acc }, {})
  const dominantState = Object.entries(stateCounts).sort((a, b) => b[1] - a[1])[0]

  return (
    <div className="screen animate-screen px-6 pt-12 pb-10">
      <button onClick={onBack} className="label-sm mb-8 flex items-center gap-2 hover:text-white/50 transition-colors">{t.back}</button>
      <p className="label-sm mb-2">{t.tracking}</p>
      <h2 className="font-display text-2xl font-medium mb-8 leading-tight" style={{ color: 'rgba(255,255,255,0.88)' }}>{t.tracking_title}</h2>

      {history.length === 0 ? (
        <div className="text-center py-16">
          <p className="font-display text-2xl mb-3" style={{ color: 'rgba(255,255,255,0.1)' }}>◎</p>
          <p className="font-body text-sm" style={{ color: 'rgba(255,255,255,0.25)' }}>{t.no_data}</p>
        </div>
      ) : (
        <>
          <div className="rounded-2xl p-5 mb-5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <div className="flex gap-4 mb-5">
              {[{ label: t.stress, color: '#c084fc' }, { label: t.energy, color: '#60a5fa' }].map(l => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-1.5 rounded-full" style={{ background: l.color }} />
                  <span className="font-display text-[9px] tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.3)' }}>{l.label}</span>
                </div>
              ))}
            </div>
            <div className="flex items-end justify-between gap-1.5">
              {days.map((day, i) => (
                <div key={i} className="flex-1 flex flex-col gap-1">
                  <div className="flex gap-0.5">
                    <div className="flex-1"><Bar value={day.entry?.stress} color="#c084fc" /></div>
                    <div className="flex-1"><Bar value={day.entry?.energy} color="#60a5fa" /></div>
                  </div>
                  <p className="font-display text-[8px] tracking-wider uppercase text-center mt-1"
                    style={{ color: day.isToday ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.2)' }}>{day.label}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="label-sm mb-3">{t.seven_day_avg}</p>
          <div className="grid grid-cols-2 gap-3 mb-5">
            {[
              { label: t.stress,       key: 'stress',       color: '#c084fc' },
              { label: t.energy,       key: 'energy',       color: '#60a5fa' },
              { label: t.overthinking, key: 'overthinking', color: '#f97316' },
              { label: t.sleep,        key: 'sleep',        color: '#34d399' },
            ].map(({ label, key, color }) => {
              const val = avg(key)
              return (
                <div key={key} className="rounded-2xl p-4" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <p className="font-display text-[9px] tracking-widest uppercase mb-1" style={{ color: 'rgba(255,255,255,0.3)' }}>{label}</p>
                  <p className="font-display text-2xl font-medium" style={{ color: val != null ? color : 'rgba(255,255,255,0.15)' }}>{val ?? '—'}</p>
                </div>
              )
            })}
          </div>

          {dominantState && (
            <div className="rounded-2xl px-5 py-4" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <p className="label-sm mb-1">{t.most_common}</p>
              <p className="font-display text-sm tracking-wider" style={{ color: STATE_COLORS[dominantState[0]] ?? '#fff' }}>
                {stateLabels[dominantState[0]] ?? dominantState[0]} — {dominantState[1]}x
              </p>
            </div>
          )}
        </>
      )}
    </div>
  )
}
