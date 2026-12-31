import type { EdgeCase } from '../../domain/demo-event.types'

const edgeCases: { id: EdgeCase; label: string }[] = [
    { id: 'inaccurate', label: 'Poca precisión' },
    { id: 'stale', label: 'Hora vieja' },
    { id: 'outOfOrder', label: 'Fuera de orden' },
    { id: 'notStarted', label: 'Sesión sin iniciar' },
]

type DemoEdgeCasesProps = {
    available: Record<EdgeCase, boolean>
    onSend: (edgeCase: EdgeCase) => void
}

export function DemoEdgeCases({ available, onSend }: DemoEdgeCasesProps) {
    return (
        <section className="rounded-[20px] border border-line bg-surface px-5 py-4.5">
            <h2 className="text-[15px] font-bold">Probar casos de borde</h2>
            <p className="mt-1 text-[13px] text-muted">Mandá una posición a propósito mala y mirá cómo responde el motor.</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
                {edgeCases.map((edgeCase) => (
                    <button
                        key={edgeCase.id}
                        type="button"
                        onClick={() => onSend(edgeCase.id)}
                        disabled={!available[edgeCase.id]}
                        className="min-h-11 rounded-xl border border-slate-300 px-2.5 text-sm font-semibold hover:bg-slate-100 disabled:opacity-40"
                    >
                        {edgeCase.label}
                    </button>
                ))}
            </div>
        </section>
    )
}
