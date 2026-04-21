import React, { useState, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { LangContext } from '../App'

export default function OneWin({ onBack }) {
  const { t } = useContext(LangContext)
  const today = new Date().toDateString()
  const [winData, setWinData] = useLocalStorage('overload-win', { date: '', task: '', done: false })
  const [input, setInput] = useState('')
  const [editing, setEditing] = useState(false)
  const isToday = winData.date === today
  const showInput = !isToday || editing

  const handleSet = () => {
    if (!input.trim()) return
    setWinData({ date: today, task: input.trim(), done: false })
    setInput(''); setEditing(false)
  }

  return (
    <div className="screen animate-screen px-6 pt-12 pb-8">
      <button onClick={onBack} className="label-sm mb-8 flex items-center gap-2 hover:text-white/50 transition-colors">{t.back}</button>
      <p className="label-sm mb-2">{t.one_win}</p>
      <h2 className="font-display text-2xl font-medium mb-2 leading-tight" style={{ color: 'rgba(255,255,255,0.88)' }}>
        {t.one_task}<br />{t.thats_all}
      </h2>
      <p className="font-body text-sm mb-6" style={{ color: 'rgba(255,255,255,0.35)' }}>{t.one_win_desc}</p>
      <div className="px-4 py-3 rounded-xl mb-8" style={{ background: 'rgba(255,255,255,0.03)', borderLeft: '2px solid rgba(245,158,11,0.5)' }}>
        <p className="font-body text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>{t.one_win_insight}</p>
      </div>
      {showInput ? (
        <div>
          <textarea value={input} onChange={e => setInput(e.target.value)} placeholder={t.what_one_thing} rows={3}
            className="w-full rounded-2xl px-5 py-4 font-body text-base resize-none outline-none mb-4"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', color: '#e2e8f0', caretColor: '#e2e8f0', transition: 'border-color 0.2s' }}
            onFocus={e => e.target.style.borderColor = 'rgba(255,255,255,0.28)'}
            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSet() } }} />
          <button onClick={handleSet} disabled={!input.trim()} className="btn-primary"
            style={{ background: 'rgba(255,255,255,0.9)', color: '#07080d', opacity: input.trim() ? 1 : 0.3 }}>{t.set}</button>
        </div>
      ) : isToday && winData.done ? (
        <div>
          <div className="rounded-2xl p-6 text-center mb-6" style={{ background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.2)' }}>
            <p className="text-3xl mb-3" style={{ color: '#34d399' }}>◉</p>
            <p className="font-display text-xs tracking-widest uppercase mb-2" style={{ color: '#34d399' }}>{t.completed}</p>
            <p className="font-body text-base" style={{ color: 'rgba(255,255,255,0.7)' }}>"{winData.task}"</p>
          </div>
          <p className="font-body text-sm text-center mb-8" style={{ color: 'rgba(255,255,255,0.3)' }}>{t.enough_today}</p>
          <button onClick={() => { setWinData({ date: '', task: '', done: false }); setEditing(true) }} className="btn-ghost">{t.set_new_task}</button>
        </div>
      ) : (
        <div>
          <div className="rounded-2xl p-5 mb-5" style={{ background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.18)' }}>
            <p className="label-sm mb-2" style={{ color: 'rgba(245,158,11,0.7)' }}>{t.todays_task}</p>
            <p className="font-body text-lg leading-relaxed" style={{ color: 'rgba(255,255,255,0.82)' }}>{winData.task}</p>
          </div>
          <button onClick={() => setWinData({ ...winData, done: true })} className="btn-primary mb-3"
            style={{ background: 'rgba(255,255,255,0.9)', color: '#07080d' }}>{t.mark_complete}</button>
          <button onClick={() => { setWinData({ date: '', task: '', done: false }); setEditing(true) }} className="btn-ghost">{t.change_task}</button>
        </div>
      )}
    </div>
  )
}
