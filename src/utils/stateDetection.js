export function detectState({ stress, energy, overthinking, sleep }) {
  if (stress >= 65 && overthinking >= 60) {
    return {
      id: 'overloaded',
      label: 'Overloaded',
      emoji: '◈',
      description: 'Too much input and pressure. Your system is saturated.',
      tip: 'You are not behind. You are overloaded. Cut input first.',
      bg: 'linear-gradient(160deg, #1f0a35 0%, #120d20 45%, #07080d 100%)',
      glow: 'radial-gradient(ellipse at 50% -10%, rgba(167,100,250,0.18) 0%, transparent 65%)',
      accentColor: '#c084fc',
      accentRgb: '192,132,252',
      cardBg: 'rgba(167,100,250,0.08)',
      cardBorder: 'rgba(167,100,250,0.2)',
      actions: ['reduce', 'reset'],
    }
  }

  if (energy <= 35 && sleep <= 40) {
    return {
      id: 'fatigued',
      label: 'Mentally Fatigued',
      emoji: '◌',
      description: 'Low resources. Your body and mind need recovery, not more tasks.',
      tip: 'Rest is productive. Forcing output now costs more tomorrow.',
      bg: 'linear-gradient(160deg, #071a1f 0%, #0a1218 45%, #07080d 100%)',
      glow: 'radial-gradient(ellipse at 50% -10%, rgba(45,212,191,0.14) 0%, transparent 65%)',
      accentColor: '#2dd4bf',
      accentRgb: '45,212,191',
      cardBg: 'rgba(45,212,191,0.07)',
      cardBorder: 'rgba(45,212,191,0.18)',
      actions: ['reset', 'reduce'],
    }
  }

  if (stress <= 35 && energy <= 45) {
    return {
      id: 'understructured',
      label: 'Under-Structured',
      emoji: '◎',
      description: 'No clear direction. Low activation. You need one concrete anchor.',
      tip: 'Boredom is not rest. Pick one task and start the clock.',
      bg: 'linear-gradient(160deg, #0a0f25 0%, #0c1020 45%, #07080d 100%)',
      glow: 'radial-gradient(ellipse at 50% -10%, rgba(79,142,247,0.15) 0%, transparent 65%)',
      accentColor: '#60a5fa',
      accentRgb: '96,165,250',
      cardBg: 'rgba(79,142,247,0.07)',
      cardBorder: 'rgba(79,142,247,0.18)',
      actions: ['continue', 'reset'],
    }
  }

  return {
    id: 'stable',
    label: 'Stable',
    emoji: '●',
    description: 'Your state is balanced. Maintain structure and measured pace.',
    tip: 'Stability is not a ceiling. It is the floor. Build from here.',
    bg: 'linear-gradient(160deg, #0a1018 0%, #0c1015 45%, #07080d 100%)',
    glow: 'radial-gradient(ellipse at 50% -10%, rgba(52,211,153,0.12) 0%, transparent 65%)',
    accentColor: '#34d399',
    accentRgb: '52,211,153',
    cardBg: 'rgba(52,211,153,0.07)',
    cardBorder: 'rgba(52,211,153,0.18)',
    actions: ['continue'],
  }
}

export const ACTION_DEFS = {
  reduce: {
    id: 'reduce',
    label: 'Reduce Load',
    sub: 'Cut one thing. Lower expectations.',
    icon: '↓',
  },
  reset: {
    id: 'reset',
    label: 'Reset Mode',
    sub: '2–5 min. Stop input. Let the system breathe.',
    icon: '◌',
  },
  continue: {
    id: 'continue',
    label: 'Controlled Mode',
    sub: 'One task. Measured pace.',
    icon: '→',
  },
}
