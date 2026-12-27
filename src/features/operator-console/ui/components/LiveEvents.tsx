import { Check, MapPin, Play } from 'lucide-react'

const points = [
    { id: 1, name: 'Punto 2 completado', event: 'checkpoint.completed' as const, time: '21:21:06' },
    { id: 2, name: '10.0002, 10.0002 - ±5m', event: 'location.updated' as const, time: '21:21:14' },
    { id: 3, name: 'Punto 2 completado', event: 'session.started' as const, time: '21:12:00' },
]

const icons = {
  'checkpoint.completed': { Icon: Check, style: 'bg-green-100 text-green-900' },
  'location.updated': { Icon: MapPin, style: 'bg-blue-100 text-blue-900' },
  'session.started': { Icon: Play, style: 'bg-slate-200 text-slate-700' },
}

export function LiveEvents() {
    return (
        <div>
            <div className="flex text-sm font-bold">
                <h2>Eventos en vivo</h2>
            </div>
            {
                points.map((point) => {
                    const { Icon, style } = icons[point.event]

                    return (
                    <div key={point.id} className="flex min-h-12 items-center justify-between border-t border-line gap-3">
                        <div className="flex items-center gap-2">
                            <div className={`flex size-6.5 items-center justify-center font-bold rounded-full text-sm 
                                   ${style}
                                `}
                                >
                                <Icon aria-hidden="true" className="size-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <div className="text-sm font-semibold">
                                    {point.name}
                                </div>
                                <div className="font-mono text-xs text-muted">
                                    {point.event}
                                </div>
                            </div>
                        </div>
                        <span className="font-mono text-xs">
                            {point.time}
                        </span>
                    </div>
                    )
                })
            }
        </div>
    )
}