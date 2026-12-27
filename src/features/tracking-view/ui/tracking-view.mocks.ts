export const trackingStates = {
    live: { pill: 'En curso', tone: 'blue', updated: 'Actualizado hace 4 s', headline: 'Tu recorrido está en curso', detail: 'Se dirige al punto 2 de 3.' },
    waiting: { pill: 'Esperando inicio', tone: 'slate', updated: 'Sin datos todavía', headline: 'Aún no comenzó', detail: 'Esta página se actualizará sola cuando empiece el recorrido.' },
    done: { pill: 'Finalizado', tone: 'green', updated: 'Finalizó a las 21:18', headline: 'Recorrido finalizado', detail: 'Pasó por los 3 puntos.' },
} as const