type PointStatus = 'done' | 'next' | 'pending';

type Point = {
    id: number;
    status: PointStatus;
    time: string
}


const points: Point[] = [
    { id: 1, status: 'done', time: '21:06' },
    { id: 2, status: 'next', time: '' },
    { id: 3, status: 'pending', time: '' },
]

const styles: Record<PointStatus, string> = {
    done: 'bg-green-700 text-white',
    next: 'border-3 border-amber-700 text-amber-900',
    pending: 'border-2 border-slate-500 text-slate-700',
}

const names: Record<PointStatus, string> = {
    done: 'Completado',
    next: 'Siguiente punto',
    pending: 'Pendiente',
}
export function TrackingProgress() {
    const doneCount = points.filter((point) => point.status === 'done').length
    const percent = (doneCount / points.length) * 100
    return (

        <div className="mt-4">
            <div className="flex items-center justify-between text-sm font-semibold">
                <div>Puntos completados</div>
                <div>{doneCount} de {points.length}</div>
            </div>
            <div className="mt-2 h-2 bg-line rounded-full overflow-hidden">
                <div className="h-full bg-green-700 rounded-full" style={{ width: `${percent}%` }}></div>
            </div>
            <div className="mt-3">
                {
                    points.map((point) => (
                        <div key={point.id} className="flex min-h-13 items-center justify-between border-t border-line gap-3">
                            <div className="flex items-center gap-2">
                                <div className={`flex size-7 items-center justify-center font-bold rounded-full text-sm 
                                ${styles[point.status]}
                                `}
                                >
                                    {point.status == 'done' ? '✓' : point.id}
                                </div>
                                <div className="flex-1">
                                    <div className="text-sm font-semibold">
                                        Punto {point.id}
                                    </div>
                                    <div className="text-xs text-muted">
                                        {names[point.status]}
                                    </div>
                                </div>
                            </div>
                            <span className="font-mono text-xs">
                                {point.time}
                            </span>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}