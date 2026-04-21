// Translated state content - labels, descriptions, tips, insights
export const STATE_CONTENT = {
  EN: {
    overloaded:      { label: 'Overloaded',          desc: 'Too much input and pressure. Your system is saturated.',                              tip: 'You are not behind. You are overloaded. Cut input first.',              insight: 'High cortisol blocks working memory. Output quality drops before you notice.' },
    fatigued:        { label: 'Mentally Fatigued',   desc: 'Low resources. Your body and mind need recovery, not more tasks.',                    tip: 'Rest is productive. Forcing output now costs more tomorrow.',           insight: 'Sleep debt compounds. One bad night affects cognition for 3+ days.' },
    understructured: { label: 'Unfocused',           desc: 'No clear direction. Low activation. You need one concrete anchor.',                   tip: 'Boredom is not rest. Pick one task and start the clock.',               insight: 'Ambiguity activates the same stress response as threat.' },
    stable:          { label: 'Stable',              desc: 'Your state is balanced. Maintain structure and measured pace.',                        tip: 'Stability is not a ceiling. It is the floor. Build from here.',         insight: 'Consistent structure prevents overload before it starts.' },
  },
  PT: {
    overloaded:      { label: 'Sobrecarregado',      desc: 'Input e pressão a mais. O teu sistema está saturado.',                               tip: 'Não estás atrasado. Estás sobrecarregado. Corta o input primeiro.',     insight: 'Cortisol elevado bloqueia a memória de trabalho. A qualidade cai antes de o notar.' },
    fatigued:        { label: 'Mentalmente Fatigado',desc: 'Poucos recursos. O teu corpo e mente precisam de recuperação, não de mais tarefas.',  tip: 'Descansar é produtivo. Forçar output agora custa mais amanhã.',         insight: 'A dívida de sono agrava-se. Uma má noite afeta a cognição durante 3+ dias.' },
    understructured: { label: 'Sem Foco',            desc: 'Sem direção clara. Baixa ativação. Precisas de uma âncora concreta.',                 tip: 'Aborrecimento não é descanso. Escolhe uma tarefa e começa.',             insight: 'A ambiguidade ativa a mesma resposta de stress que uma ameaça.' },
    stable:          { label: 'Estável',             desc: 'O teu estado está equilibrado. Mantém a estrutura e o ritmo medido.',                  tip: 'A estabilidade não é um teto. É o chão. Constrói a partir daqui.',     insight: 'Estrutura consistente previne a sobrecarga antes de começar.' },
  },
  ES: {
    overloaded:      { label: 'Sobrecargado',        desc: 'Demasiado input y presión. Tu sistema está saturado.',                                tip: 'No estás atrasado. Estás sobrecargado. Reduce el input primero.',       insight: 'El cortisol alto bloquea la memoria de trabajo. La calidad cae antes de que lo notes.' },
    fatigued:        { label: 'Mentalmente Fatigado',desc: 'Pocos recursos. Tu cuerpo y mente necesitan recuperación, no más tareas.',            tip: 'Descansar es productivo. Forzar output ahora cuesta más mañana.',       insight: 'La deuda de sueño se acumula. Una mala noche afecta la cognición durante 3+ días.' },
    understructured: { label: 'Sin Enfoque',         desc: 'Sin dirección clara. Baja activación. Necesitas un ancla concreta.',                  tip: 'El aburrimiento no es descanso. Elige una tarea y empieza.',            insight: 'La ambigüedad activa la misma respuesta de estrés que una amenaza.' },
    stable:          { label: 'Estable',             desc: 'Tu estado está equilibrado. Mantén la estructura y el ritmo medido.',                  tip: 'La estabilidad no es un techo. Es el suelo. Construye desde aquí.',    insight: 'La estructura consistente previene la sobrecarga antes de que empiece.' },
  },
  IT: {
    overloaded:      { label: 'Sovraccarico',        desc: 'Troppo input e pressione. Il tuo sistema è saturo.',                                  tip: "Non sei in ritardo. Sei sovraccarico. Riduci l'input prima.",           insight: "Il cortisolo alto blocca la memoria di lavoro. La qualità cala prima che te ne accorga." },
    fatigued:        { label: 'Mentalmente Affaticato',desc: 'Poche risorse. Corpo e mente hanno bisogno di recupero, non di più compiti.',       tip: 'Riposare è produttivo. Forzare output ora costa di più domani.',        insight: 'Il debito di sonno si accumula. Una brutta notte influenza la cognizione per 3+ giorni.' },
    understructured: { label: 'Non Focalizzato',     desc: "Nessuna direzione chiara. Bassa attivazione. Hai bisogno di un'ancora concreta.",    tip: 'La noia non è riposo. Scegli un compito e inizia.',                     insight: "L'ambiguità attiva la stessa risposta allo stress di una minaccia." },
    stable:          { label: 'Stabile',             desc: 'Il tuo stato è equilibrato. Mantieni la struttura e il ritmo misurato.',               tip: 'La stabilità non è un soffitto. È il pavimento. Costruisci da qui.',   insight: 'Una struttura coerente previene il sovraccarico prima che inizi.' },
  },
  FR: {
    overloaded:      { label: 'Surchargé',           desc: "Trop d'input et de pression. Votre système est saturé.",                              tip: "Vous n'êtes pas en retard. Vous êtes surchargé. Réduisez l'input.",    insight: "Un cortisol élevé bloque la mémoire de travail. La qualité baisse avant que vous le remarquiez." },
    fatigued:        { label: 'Mentalement Fatigué', desc: 'Peu de ressources. Corps et esprit ont besoin de récupération, pas de plus de tâches.',tip: "Se reposer est productif. Forcer l'output maintenant coûte plus demain.",insight: 'La dette de sommeil se cumule. Une mauvaise nuit affecte la cognition pendant 3+ jours.' },
    understructured: { label: 'Sans Repères',        desc: "Pas de direction claire. Faible activation. Vous avez besoin d'une ancre concrète.",  tip: "L'ennui n'est pas du repos. Choisissez une tâche et commencez.",       insight: "L'ambiguïté active la même réponse au stress qu'une menace." },
    stable:          { label: 'Stable',              desc: 'Votre état est équilibré. Maintenez la structure et le rythme mesuré.',                tip: "La stabilité n'est pas un plafond. C'est le sol. Construisez d'ici.",  insight: "Une structure cohérente prévient la surcharge avant qu'elle ne commence." },
  },
}

// Weather type per state: 'rain' | 'sun' | 'mist' | 'clear'
export const STATE_WEATHER = {
  overloaded:      'rain',
  fatigued:        'mist',
  understructured: 'mist',
  stable:          'sun',
}
