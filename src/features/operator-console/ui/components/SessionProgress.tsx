import { Check } from 'lucide-react'

const points = [
    { id: 1, isDone: true, time: '21:06' },
    { id: 2, isDone: true, time: '21:14' },
    { id: 3, isDone: false, time: '' },
]

export function SessionProgress() {
    const doneCount = points.filter((point) => point.isDone).length

    return (
        <div>
            <div className=" flex text-sm font-bold items-center justify-between">
                <h2>
                    Progreso
                </h2>
                <span>
                    {doneCount} de {points.length}
                </span>
            </div>
            {
                points.map((point) => (
                    <div key={point.id} className="flex min-h-12 items-center justify-between border-t border-line gap-3">
                        <div className="flex items-center gap-2">
                            <div className={`flex size-6.5 items-center justify-center font-bold rounded-full text-sm 
                                ${
                                   point.isDone 
                                   ? 'bg-green-700 text-white'
                                   : 'border-3 border-amber-700 text-amber-900' 
                                }
                                `}
                                >
                                {point.isDone ? <Check className="size-4" strokeWidth={3} /> : point.id}
                            </div>
                            <div className="flex-1">
                                <div className="text-sm font-semibold">
                                    Punto {point.id}
                                </div>
                                <div className="text-xs text-muted">
                                    {point.isDone ? 'Completado' : 'Siguiente punto'}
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
    )
}