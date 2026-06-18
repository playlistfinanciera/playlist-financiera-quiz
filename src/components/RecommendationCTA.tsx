import type { GlobalScore } from '../types/quiz'

interface RecommendationCTAProps {
  recommendation: GlobalScore['recommendation']
}

const RECOMMENDATIONS = {
  'debt-attack': {
    title: 'Ataque de Deudas',
    text: 'Basado en tu diagnóstico, te recomiendo empezar con un proceso de',
    bold: 'Ataque de Deudas',
    detail:
      'Vamos a diseñar un plan para reducir tu carga de deuda, liberar flujo de caja, y recuperar el control de tus finanzas.',
    icon: '🎯',
  },
  'financial-order': {
    title: 'Orden Financiero',
    text: 'Basado en tu diagnóstico, te recomiendo un proceso de',
    bold: 'Orden Financiero',
    detail:
      'Vamos a estructurar tu presupuesto, construir tu fondo de emergencia, y optimizar cómo fluye tu dinero para que empieces a generar margen real.',
    icon: '🗂️',
  },
  'investment-bases': {
    title: 'Bases de Inversión',
    text: 'Basado en tu diagnóstico, estás listo para dar el siguiente paso:',
    bold: 'Bases de Inversión',
    detail:
      'Vamos a definir tu perfil de riesgo, explorar opciones de inversión, y armar tu primer portafolio para que tu dinero empiece a trabajar para ti.',
    icon: '📈',
  },
}

export function RecommendationCTA({ recommendation }: RecommendationCTAProps) {
  const rec = RECOMMENDATIONS[recommendation]

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border-2 border-brand-red/30">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">{rec.icon}</span>
        <p className="text-xs font-medium text-brand-muted uppercase tracking-wide">
          Recomendación de acompañamiento
        </p>
      </div>

      <p className="text-brand-dark/80 text-base mb-1 leading-relaxed">
        {rec.text}{' '}
        <span className="font-bold text-brand-red">{rec.bold}</span>.
      </p>
      <p className="text-brand-dark/70 text-sm mb-5 leading-relaxed">{rec.detail}</p>

      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href="#agendar"
          className="flex-1 bg-brand-red text-white text-center font-bold py-3 px-6 rounded-xl
            hover:bg-brand-red/90 transition-colors font-heading text-base"
        >
          Agenda tu sesión de coaching
        </a>
        <a
          href="#whatsapp"
          className="flex-1 border-2 border-brand-red text-brand-red text-center font-bold py-3 px-6 rounded-xl
            hover:bg-brand-red/5 transition-colors font-heading text-base"
        >
          Enviar resultados por WhatsApp
        </a>
      </div>
    </div>
  )
}
