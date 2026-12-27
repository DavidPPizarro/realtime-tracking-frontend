import type { Point } from './components/TrackingProgress';

export type TrackingState = {
    pill: string;
    tone: 'blue' | 'slate' | 'green';
    updated: string;
    headline: string;
    detail: string;
    points: Point[];
    banner?: { text: string; style: string };
    summary?: { label: string; value: string }[];
}

const livePoints: Point[] = [
    { id: 1, status: 'done', time: '21:06' },
    { id: 2, status: 'next', time: '' },
    { id: 3, status: 'pending', time: '' },
]

const waitingPoints: Point[] = [
    { id: 1, status: 'pending', time: '' },
    { id: 2, status: 'pending', time: '' },
    { id: 3, status: 'pending', time: '' },
]

const donePoints: Point[] = [
    { id: 1, status: 'done', time: '21:02' },
    { id: 2, status: 'done', time: '21:09' },
    { id: 3, status: 'done', time: '21:16' },
]

export const trackingStates: Record<'live' | 'waiting' | 'done' | 'lost' | 'offline', TrackingState> = {
    live: { pill: 'En curso', tone: 'blue', updated: 'Actualizado hace 4 s', headline: 'Tu recorrido está en curso', detail: 'Se dirige al punto 2 de 3.', points: livePoints },
    waiting: { pill: 'Esperando inicio', tone: 'slate', updated: 'Sin datos todavía', headline: 'Aún no comenzó', detail: 'Esta página se actualizará sola cuando empiece el recorrido.', points: waitingPoints },
    done: {
        pill: 'Finalizado', tone: 'green', updated: 'Finalizó a las 21:18', headline: 'Recorrido finalizado', detail: 'Pasó por los 3 puntos.', points: donePoints,
        summary: [
            { label: 'Inicio', value: '20:48' },
            { label: 'Fin', value: '21:18' },
            { label: 'Duración', value: '30 min' },
        ],
    },
    lost: {
        pill: 'En curso', tone: 'blue', updated: 'Última señal hace 2 min', headline: 'Tu recorrido está en curso', detail: 'Se dirige al punto 2 de 3.', points: livePoints,
        banner: { text: 'Sin señal del vehículo desde hace 2 min. Mostrando la última posición conocida.', style: 'bg-amber-100 text-amber-900' }
    },
    offline: {
        pill: 'En curso', tone: 'blue', updated: 'Datos de hace 4 s', headline: 'Tu recorrido está en curso', detail: 'Se dirige al punto 2 de 3.', points: livePoints,
        banner: { text: 'Sin conexión. Reconectando…', style: 'bg-ink text-white' }
    },
}