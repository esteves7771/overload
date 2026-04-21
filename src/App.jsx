import React, { useState, useRef, useEffect, useContext, createContext } from 'react'
import { detectState } from './utils/stateDetection'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useLang } from './hooks/useLang'
import { LANGUAGES } from './i18n'
import { STATE_CONTENT } from './stateLabels'
import CheckIn from './screens/CheckIn'
import Result from './screens/Result'
import Reset from './screens/Reset'
import OneWin from './screens/OneWin'
import Tracking from './screens/Tracking'
import ReduceLoad from './screens/ReduceLoad'

export const LangContext = createContext(null)

const SCREENS = {
  HOME: 'home', CHECKIN: 'checkin', RESULT: 'result',
  RESET: 'reset', ONE_WIN: 'onewin', TRACKING: 'tracking', REDUCE: 'reduce',
}

const APP_QUOTES = {
  EN: ['Clarity over speed.', 'One thing at a time.', 'Reduce input. Regain control.', 'Rest is not failure.', 'The system needs space to reset.', 'Focus is a resource. Spend it wisely.'],
  PT: ['Clareza acima de velocidade.', 'Uma coisa de cada vez.', 'Reduz o input. Recupera o controlo.', 'Descansar não é falhar.', 'O sistema precisa de espaço para fazer reset.', 'O foco é um recurso. Gasta-o com sabedoria.'],
  ES: ['Claridad sobre velocidad.', 'Una cosa a la vez.', 'Reduce el input. Recupera el control.', 'Descansar no es fallar.', 'El sistema necesita espacio para reiniciarse.', 'El foco es un recurso. Úsalo con sabiduría.'],
  IT: ['Chiarezza prima della velocità.', 'Una cosa alla volta.', "Riduci l'input. Riprendi il controllo.", 'Riposare non è fallire.', 'Il sistema ha bisogno di spazio per fare reset.', 'Il focus è una risorsa. Usala con saggezza.'],
  FR: ['Clarté avant vitesse.', 'Une chose à la fois.', "Réduisez l'input. Reprenez le contrôle.", "Le repos n'est pas un échec.", 'Le système a besoin d\'espace pour se réinitialiser.', 'La concentration est une ressource. Dépensez-la judicieusement.'],
}

// ── Language Picker ──────────────────────────────────────────────
function LangPicker() {
  const { lang, setLang } = useContext(LangContext)
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="font-display text-[10px] tracking-widest px-2.5 py-1.5 rounded-lg transition-all"
        style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.55)' }}
      >
        {lang}
      </button>
      {open && (
        <div className="absolute right-0 top-9 rounded-xl overflow-hidden z-50 min-w-[140px]"
          style={{ background: '#12151f', border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
          {LANGUAGES.map(l => (
            <button
              key={l.code}
              onClick={() => { setLang(l.code); setOpen(false) }}
              className="w-full text-left px-4 py-3 flex items-center gap-3 transition-all"
              style={{ background: lang === l.code ? 'rgba(255,255,255,0.06)' : 'transparent', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
            >
              <span className="text-base">{l.flag}</span>
              <div>
                <p className="font-display text-[10px] tracking-widest uppercase" style={{ color: lang === l.code ? '#60a5fa' : 'rgba(255,255,255,0.6)' }}>{l.code}</p>
                <p className="font-body text-[10px]" style={{ color: 'rgba(255,255,255,0.25)' }}>{l.label}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Quote Carousel ───────────────────────────────────────────────
function QuoteCarousel() {
  const { quotes } = useContext(LangContext)
  const startIdx = new Date().getDate() % quotes.length
  const [current, setCurrent] = useState(startIdx)
  const scrollRef = useRef(null)
  const isScrolling = useRef(false)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    // Scroll to starting quote without animation
    el.scrollLeft = startIdx * el.offsetWidth
  }, [])

  const handleScroll = () => {
    if (isScrolling.current) return
    const el = scrollRef.current
    if (!el) return
    const idx = Math.round(el.scrollLeft / el.offsetWidth)
    setCurrent(idx)
  }

  return (
    <div className="mb-8">
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto"
        style={{ scrollSnapType: 'x mandatory', scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {quotes.map((q, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-full px-4 py-4 rounded-xl"
            style={{ scrollSnapAlign: 'start', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', marginRight: i < quotes.length - 1 ? '0' : '0' }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span style={{ color: '#a78bfa', fontSize: 11 }}>✦</span>
              <p className="font-display text-[9px] tracking-[0.3em] uppercase" style={{ color: 'rgba(255,255,255,0.22)' }}>Daily Insight</p>
              <p className="font-display text-[9px] ml-auto" style={{ color: 'rgba(255,255,255,0.15)' }}>{i + 1}/{quotes.length}</p>
            </div>
            <p className="font-body text-sm leading-relaxed mb-3" style={{ color: 'rgba(255,255,255,0.72)', fontStyle: 'italic' }}>
              "{q.text}"
            </p>
            <p className="font-display text-[10px] tracking-wider" style={{ color: '#a78bfa' }}>— {q.source}</p>
            {q.book ? <p className="font-display text-[9px]" style={{ color: 'rgba(255,255,255,0.2)' }}>{q.book}</p> : null}
          </div>
        ))}
      </div>
      {/* Dot indicators */}
      <div className="flex justify-center gap-1.5 mt-3">
        {quotes.map((_, i) => (
          <div key={i} className="rounded-full transition-all duration-300"
            style={{ width: i === current ? 16 : 4, height: 4, background: i === current ? '#a78bfa' : 'rgba(255,255,255,0.15)' }} />
        ))}
      </div>
    </div>
  )
}

// ── Technique Accordion ──────────────────────────────────────────
function TechniqueCard() {
  const { t, techniques } = useContext(LangContext)
  const [active, setActive] = useState(null)
  return (
    <div className="rounded-2xl overflow-hidden mb-4" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
      <div className="px-5 pt-5 pb-4" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <div className="flex items-center gap-2 mb-1">
          <span style={{ color: '#60a5fa', fontSize: 12 }}>⏱</span>
          <p className="font-display text-[9px] tracking-[0.3em] uppercase" style={{ color: 'rgba(255,255,255,0.25)' }}>{t.quick_techniques}</p>
        </div>
        <p className="font-body text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{t.techniques_sub}</p>
      </div>
      <div style={{ background: 'rgba(0,0,0,0.15)' }}>
        {techniques.map((tech, i) => {
          const isOpen = active === i
          return (
            <div key={i} style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              <button
                className="w-full text-left px-5 py-4 transition-all duration-200"
                onClick={() => setActive(isOpen ? null : i)}
                style={{ background: isOpen ? `${tech.color}12` : 'transparent' }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-base" style={{ color: tech.color }}>{tech.icon}</span>
                  <div className="flex-1">
                    <p className="font-display text-xs tracking-wider uppercase" style={{ color: isOpen ? tech.color : 'rgba(255,255,255,0.65)' }}>
                      {tech.name}
                    </p>
                    <p className="font-display text-[9px] tracking-widest" style={{ color: 'rgba(255,255,255,0.25)' }}>
                      {tech.duration} {t.min} · {tech.source}
                    </p>
                  </div>
                  <span className="font-display text-sm transition-transform duration-200" style={{ color: 'rgba(255,255,255,0.2)', display: 'inline-block', transform: isOpen ? 'rotate(90deg)' : 'none' }}>›</span>
                </div>
              </button>
              {isOpen && (
                <div className="px-5 pb-5" style={{ background: `${tech.color}08` }}>
                  <div className="space-y-2.5">
                    {tech.steps.map((step, si) => (
                      <div key={si} className="flex items-start gap-3">
                        <span className="font-display text-[10px] mt-0.5 w-4 flex-shrink-0" style={{ color: tech.color, opacity: 0.6 }}>{si + 1}</span>
                        <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Home Screen ──────────────────────────────────────────────────
function HomeScreen({ onNavigate, history, winData }) {
  const { lang, t } = useContext(LangContext)
  const today = new Date().toDateString()
  const todayEntry = history.find(h => h.date === today)
  const todayWin = winData.date === today
  const hour = new Date().getHours()
  const greeting = hour < 12 ? t.greeting_morning : hour < 18 ? t.greeting_afternoon : t.greeting_evening
  const appQuotes = APP_QUOTES[lang] || APP_QUOTES.EN
  const strip = appQuotes[new Date().getDate() % appQuotes.length]

  const streakCount = (() => {
    let count = 0; const d = new Date()
    while (true) {
      if (history.find(h => h.date === d.toDateString())) { count++; d.setDate(d.getDate() - 1) } else break
    }
    return count
  })()

  const TOOLS = [
    { key: 'ONE_WIN',  label: t.one_win,    sub: t.one_win_sub,    icon: '◉' },
    { key: 'RESET',    label: t.reset_mode, sub: t.reset_mode_sub, icon: '◌' },
    { key: 'TRACKING', label: t.tracking,   sub: t.tracking_sub,   icon: '▣' },
  ]

  return (
    <div className="screen px-6 pt-12 pb-10">
      {/* Ambient orb */}
      <div className="absolute top-0 left-0 right-0 h-64 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #4f8ef7 0%, transparent 70%)' }} />
      </div>

      {/* Header row */}
      <div className="relative flex items-start justify-between mb-8">
        <div>
          <p className="font-display text-[10px] tracking-[0.4em] uppercase mb-1" style={{ color: 'rgba(255,255,255,0.25)' }}>{greeting}</p>
          <h1 className="font-display text-3xl font-medium tracking-tight" style={{ color: 'rgba(255,255,255,0.92)' }}>OVERLOAD</h1>
        </div>
        <div className="mt-1"><LangPicker /></div>
      </div>

      {/* Strip quote */}
      <div className="mb-6 px-4 py-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', borderLeft: '2px solid rgba(79,142,247,0.5)' }}>
        <p className="font-display text-xs tracking-wider" style={{ color: 'rgba(255,255,255,0.45)' }}>{strip}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: t.streak,   value: streakCount > 0 ? `${streakCount}d` : '—', color: '#f59e0b' },
          { label: t.checkins, value: history.length,                              color: '#60a5fa' },
          { label: t.today, value: todayEntry ? (STATE_CONTENT[lang]?.[todayEntry.state]?.label ?? todayEntry.state) : '—', color: '#a78bfa' },
        ].map(({ label, value, color }) => (
          <div key={label} className="rounded-2xl p-4 text-center" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <p className="font-display text-xl font-medium mb-1" style={{ color }}>{value}</p>
            <p className="font-display text-[9px] tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.3)' }}>{label}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <button onClick={() => onNavigate(SCREENS.CHECKIN)} className="btn-primary mb-5"
        style={{ background: 'rgba(255,255,255,0.9)', color: '#07080d' }}>
        {todayEntry ? t.check_in_again : t.start_checkin}
      </button>

      {/* Today's win */}
      {todayWin && (
        <div className="mb-5 px-5 py-4 rounded-2xl" style={{ background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.2)' }}>
          <p className="font-display text-[10px] tracking-widest uppercase mb-1" style={{ color: '#34d399' }}>{t.todays_win}</p>
          <p className="font-body text-sm" style={{ color: winData.done ? 'rgba(52,211,153,0.8)' : 'rgba(255,255,255,0.65)' }}>
            {winData.done ? '✓ ' : ''}{winData.task}
          </p>
        </div>
      )}

      {/* Tools */}
      <p className="label-sm mb-3">{t.tools}</p>
      <div className="space-y-2 mb-8">
        {TOOLS.map(({ key, label, sub, icon }) => (
          <button key={key} onClick={() => onNavigate(SCREENS[key])}
            className="w-full text-left px-5 py-4 rounded-2xl active:scale-95 transition-all duration-200"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <div className="flex items-center gap-4">
              <span className="text-lg" style={{ color: 'rgba(255,255,255,0.25)' }}>{icon}</span>
              <div className="flex-1">
                <p className="font-display text-sm tracking-wider uppercase mb-0.5" style={{ color: 'rgba(255,255,255,0.7)' }}>{label}</p>
                <p className="font-body text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{sub}</p>
              </div>
              <span style={{ color: 'rgba(255,255,255,0.15)' }}>→</span>
            </div>
          </button>
        ))}
      </div>

      {/* Daily Insight carousel */}
      <p className="label-sm mb-3">{t.daily_insight}</p>
      <QuoteCarousel />

      {/* Quick Techniques */}
      <p className="label-sm mb-3">{t.quick_techniques}</p>
      <TechniqueCard />
      <div className="h-6" />
    </div>
  )
}

// ── Root App ─────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState(SCREENS.HOME)
  const [currentState, setCurrentState] = useState(null)
  const [lastCheckIn, setLastCheckIn] = useState(null)
  const [history, setHistory] = useLocalStorage('overload-history', [])
  const [winData] = useLocalStorage('overload-win', { date: '', task: '', done: false })
  const langCtx = useLang()

  const navigate = s => setScreen(s)

  const handleAnalyze = (values) => {
    const detected = detectState(values)
    setCurrentState(detected)
    setLastCheckIn(values)
    const today = new Date().toDateString()
    setHistory(prev => [...prev.filter(h => h.date !== today), { date: today, ...values, state: detected.id }].slice(-30))
    navigate(SCREENS.RESULT)
  }

  const handleAction = (actionId) => {
    if (actionId === 'reset') navigate(SCREENS.RESET)
    else if (actionId === 'reduce') navigate(SCREENS.REDUCE)
    else navigate(SCREENS.HOME)
  }

  const bgStyle = currentState && (screen === SCREENS.RESULT || screen === SCREENS.REDUCE)
    ? { background: currentState.bg }
    : { background: 'linear-gradient(160deg, #0a0d18 0%, #07080d 100%)' }

  const glowStyle = currentState && (screen === SCREENS.RESULT || screen === SCREENS.REDUCE)
    ? { background: currentState.glow }
    : { background: 'radial-gradient(ellipse at 50% -10%, rgba(79,142,247,0.07) 0%, transparent 60%)' }

  return (
    <LangContext.Provider value={langCtx}>
      <div className="grain relative h-full w-full" style={{ ...bgStyle, transition: 'background 0.8s ease' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ ...glowStyle, transition: 'background 0.8s ease' }} />
        <div className="relative h-full max-w-md mx-auto">
          {screen === SCREENS.HOME     && <HomeScreen onNavigate={navigate} history={history} winData={winData} />}
          {screen === SCREENS.CHECKIN  && <CheckIn onAnalyze={handleAnalyze} onBack={() => navigate(SCREENS.HOME)} />}
          {screen === SCREENS.RESULT   && currentState && <Result state={currentState} checkIn={lastCheckIn} onAction={handleAction} onBack={() => navigate(SCREENS.HOME)} />}
          {screen === SCREENS.RESET    && <Reset onDone={() => navigate(SCREENS.HOME)} />}
          {screen === SCREENS.ONE_WIN  && <OneWin onBack={() => navigate(SCREENS.HOME)} />}
          {screen === SCREENS.TRACKING && <Tracking history={history} onBack={() => navigate(SCREENS.HOME)} />}
          {screen === SCREENS.REDUCE   && <ReduceLoad state={currentState} onDone={() => navigate(SCREENS.HOME)} />}
        </div>
      </div>
    </LangContext.Provider>
  )
}
