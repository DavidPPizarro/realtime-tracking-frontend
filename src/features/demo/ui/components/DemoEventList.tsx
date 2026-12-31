import type { DemoLogEntry } from '../hooks/useDemoRun'

const rejectionDetails: Record<string, string> = {
    inaccurate: 'La precisión (120 m) supera el máximo de 50 m.',
    stale: 'La hora de la posición es más vieja que la última.',
}

const errorDetails: Record<string, string> = {
    SESSION_NOT_IN_PROGRESS: 'La sesión no está en curso: hay que iniciarla antes de enviar posiciones.',
}

function describe(entry: DemoLogEntry) {
    switch (entry.type) {
        case 'started':
            return { title: 'Sesión iniciada', detail: 'session.started', dot: 'bg-slate-400' }
        case 'accepted':
            return { title: 'Posición aceptada', detail: `${entry.latitude.toFixed(4)}, ${entry.longitude.toFixed(4)} · ±${entry.accuracy} m`, dot: 'bg-slate-400' }
        case 'rejected':
            return { title: `Rechazada: ${entry.reason}`, detail: rejectionDetails[entry.reason] ?? 'La posición no se tuvo en cuenta.', dot: 'bg-amber-500' }
        case 'outOfOrder':
            return { title: 'Fuera de orden', detail: `Se aceptó sobre el punto ${entry.sequence}, pero no lo completa: falta el anterior.`, dot: 'bg-amber-500' }
        case 'error':
            return { title: entry.code, detail: errorDetails[entry.code] ?? 'El motor no procesó la posición.', dot: 'bg-red-600' }
        case 'completed':
            return { title: `Punto ${entry.sequence} completado`, detail: 'checkpoint.completed', dot: 'bg-green-700' }
        case 'finished':
            return { title: 'Sesión finalizada', detail: 'session.finished', dot: 'bg-slate-400' }
    }
}

const formatElapsed = (seconds: number) =>
    `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`

export function DemoEventList({ entries }: { entries: DemoLogEntry[] }) {
    if (!entries.length) return <p className="mt-3 text-sm text-muted">Preparando la sesión…</p>

    return (
        <ul className="mt-3" aria-live="polite">
            {entries.map((entry) => {
                const view = describe(entry)

                return (
                    <li key={entry.id} className="flex gap-3 border-t border-line py-3 motion-safe:animate-[slide-in_0.4s_ease-out]">
                        <span aria-hidden="true" className={`mt-1.5 size-3 shrink-0 rounded-full ${view.dot}`} />
                        <div className="min-w-0 flex-1">
                            <div className="flex justify-between gap-2">
                                <p className="text-sm font-semibold wrap-break-word">{view.title}</p>
                                <span className="font-mono text-xs text-muted">{formatElapsed(entry.elapsedSeconds)}</span>
                            </div>
                            {entry.type === 'completed' && (
                                <span className="mr-2 rounded-full bg-green-100 px-2 py-0.5 text-[11px] font-bold text-green-900">Evento para webhook</span>
                            )}
                            <span className="text-xs text-muted">{view.detail}</span>
                        </div>
                    </li>
                )
            })}
        </ul>
    )
}
