import React, { useState, useContext } from 'react'
import { LangContext } from '../App'

const TIPS_BY_LANG = {
  EN: [
    { text: "Remove one item from today's task list.", tag: 'tasks' },
    { text: 'Delay one non-urgent decision to tomorrow.', tag: 'decisions' },
    { text: 'Close all browser tabs except one.', tag: 'environment' },
    { text: 'Disable notifications for the next 2 hours.', tag: 'input' },
    { text: 'Say no to one request today.', tag: 'boundaries' },
    { text: 'Do the smallest possible version of the task.', tag: 'scope' },
    { text: 'Block 30 minutes with no meetings or calls.', tag: 'time' },
    { text: 'Eat something. Drink water. Basic maintenance.', tag: 'body' },
  ],
  PT: [
    { text: 'Remove um item da lista de tarefas de hoje.', tag: 'tarefas' },
    { text: 'Adia uma decisão não urgente para amanhã.', tag: 'decisões' },
    { text: 'Fecha todos os separadores do browser exceto um.', tag: 'ambiente' },
    { text: 'Desativa notificações durante as próximas 2 horas.', tag: 'input' },
    { text: 'Diz não a um pedido hoje.', tag: 'limites' },
    { text: 'Faz a versão mais pequena possível da tarefa.', tag: 'âmbito' },
    { text: 'Bloqueia 30 minutos sem reuniões ou chamadas.', tag: 'tempo' },
    { text: 'Come algo. Bebe água. Manutenção básica.', tag: 'corpo' },
  ],
  ES: [
    { text: 'Elimina un elemento de la lista de tareas de hoy.', tag: 'tareas' },
    { text: 'Pospón una decisión no urgente para mañana.', tag: 'decisiones' },
    { text: 'Cierra todas las pestañas del navegador excepto una.', tag: 'entorno' },
    { text: 'Desactiva las notificaciones durante las próximas 2 horas.', tag: 'input' },
    { text: 'Di no a una solicitud hoy.', tag: 'límites' },
    { text: 'Haz la versión más pequeña posible de la tarea.', tag: 'alcance' },
    { text: 'Bloquea 30 minutos sin reuniones ni llamadas.', tag: 'tiempo' },
    { text: 'Come algo. Bebe agua. Mantenimiento básico.', tag: 'cuerpo' },
  ],
  IT: [
    { text: "Rimuovi un elemento dall'elenco delle attività di oggi.", tag: 'compiti' },
    { text: 'Rimanda una decisione non urgente a domani.', tag: 'decisioni' },
    { text: 'Chiudi tutte le schede del browser tranne una.', tag: 'ambiente' },
    { text: 'Disabilita le notifiche per le prossime 2 ore.', tag: 'input' },
    { text: 'Di no a una richiesta oggi.', tag: 'confini' },
    { text: 'Fai la versione più piccola possibile del compito.', tag: 'portata' },
    { text: 'Blocca 30 minuti senza riunioni o chiamate.', tag: 'tempo' },
    { text: 'Mangia qualcosa. Bevi acqua. Manutenzione di base.', tag: 'corpo' },
  ],
  FR: [
    { text: "Supprimez un élément de la liste de tâches d'aujourd'hui.", tag: 'tâches' },
    { text: 'Reportez une décision non urgente à demain.', tag: 'décisions' },
    { text: "Fermez tous les onglets du navigateur sauf un.", tag: 'environnement' },
    { text: 'Désactivez les notifications pendant les 2 prochaines heures.', tag: 'input' },
    { text: "Dites non à une demande aujourd'hui.", tag: 'limites' },
    { text: 'Faites la version la plus petite possible de la tâche.', tag: 'portée' },
    { text: 'Bloquez 30 minutes sans réunions ni appels.', tag: 'temps' },
    { text: 'Mangez quelque chose. Buvez de l\'eau. Maintenance de base.', tag: 'corps' },
  ],
}

const TAG_COLORS = { tasks: '#c084fc', tarefas: '#c084fc', tareas: '#c084fc', compiti: '#c084fc', tâches: '#c084fc', decisions: '#f97316', decisões: '#f97316', decisiones: '#f97316', decisioni: '#f97316', décisions: '#f97316', environment: '#60a5fa', ambiente: '#60a5fa', entorno: '#60a5fa', environnement: '#60a5fa', input: '#f59e0b', boundaries: '#f43f5e', limites: '#f43f5e', confini: '#f43f5e', límites: '#f43f5e', scope: '#34d399', âmbito: '#34d399', alcance: '#34d399', portata: '#34d399', portée: '#34d399', time: '#60a5fa', tempo: '#60a5fa', tiempo: '#60a5fa', temps: '#60a5fa', body: '#2dd4bf', corpo: '#2dd4bf', cuerpo: '#2dd4bf', corps: '#2dd4bf', tarefas2: '#c084fc' }

export default function ReduceLoad({ state, onDone }) {
  const { lang, t } = useContext(LangContext)
  const [done, setDone] = useState([])
  const tips = TIPS_BY_LANG[lang] || TIPS_BY_LANG.EN

  return (
    <div className="screen animate-screen px-6 pt-12 pb-8">
      <p className="label-sm mb-2">{t.reduce_load}</p>
      <h2 className="font-display text-2xl font-medium mb-2 leading-tight" style={{ color: 'rgba(255,255,255,0.88)' }}>
        {t.remove_not_optimize.split('\n').map((line, i) => <span key={i}>{line}{i === 0 && <br />}</span>)}
      </h2>
      <p className="font-body text-sm mb-8" style={{ color: 'rgba(255,255,255,0.35)' }}>{t.cut_one}</p>
      <div className="space-y-2.5 mb-8">
        {tips.map((tip, i) => {
          const isDone = done.includes(i)
          const tagColor = TAG_COLORS[tip.tag] || '#60a5fa'
          return (
            <button key={i} onClick={() => setDone(d => isDone ? d.filter(x => x !== i) : [...d, i])}
              className="w-full text-left px-5 py-4 rounded-2xl transition-all duration-300"
              style={{ background: isDone ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.04)', border: `1px solid ${isDone ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.08)'}`, opacity: isDone ? 0.4 : 1 }}>
              <div className="flex items-start gap-3">
                <div className="mt-1 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: isDone ? 'rgba(52,211,153,0.2)' : 'rgba(255,255,255,0.06)', border: `1px solid ${isDone ? '#34d399' : 'rgba(255,255,255,0.1)'}` }}>
                  {isDone && <span className="text-[8px]" style={{ color: '#34d399' }}>✓</span>}
                </div>
                <div className="flex-1">
                  <p className="font-body text-sm leading-relaxed" style={{ color: isDone ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.72)', textDecoration: isDone ? 'line-through' : 'none' }}>{tip.text}</p>
                  <span className="font-display text-[9px] tracking-widest uppercase" style={{ color: tagColor, opacity: isDone ? 0.4 : 0.7 }}>{tip.tag}</span>
                </div>
              </div>
            </button>
          )
        })}
      </div>
      {done.length > 0 && (
        <div className="px-4 py-3 rounded-xl mb-5" style={{ background: 'rgba(52,211,153,0.07)', border: '1px solid rgba(52,211,153,0.18)' }}>
          <p className="font-body text-sm" style={{ color: 'rgba(52,211,153,0.8)' }}>{t.items_reduced(done.length)}</p>
        </div>
      )}
      <button onClick={onDone} className="btn-primary" style={{ background: 'rgba(255,255,255,0.9)', color: '#07080d' }}>{t.done}</button>
    </div>
  )
}
