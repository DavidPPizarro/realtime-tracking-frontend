import Link from 'next/link'
import { routes } from '@/shared/config/routes'
import { MapView } from '@/shared/ui/MapView'
import { DEMO_POINTS } from '../../domain/demo-route.constants'

const mapPoints = DEMO_POINTS.map((point, index) => ({ ...point, label: index + 1 }))

export function DemoStartPage() {
    return (
        <div className="mx-auto w-full max-w-6xl py-3">
            <h1 className="text-[28px] font-bold tracking-tight">Mirá un recorrido completo en menos de 2 minutos</h1>
            <p className="mt-1.5 text-[15px] text-muted">La ruta ya está lista. Vos solo mirás: el vehículo avanza y el motor responde.</p>
            <div className="mt-5 flex flex-col gap-5 lg:flex-row">
                <section className="rounded-[20px] border border-line bg-surface p-6 lg:flex-1">
                    <h2 className="text-[15px] font-bold">Ruta de la demo</h2>
                    <ol className="mt-3 flex flex-col gap-3">
                        {DEMO_POINTS.map((point, index) => (
                            <li key={point.name} className="flex items-center gap-3 rounded-[14px] border border-line bg-slate-50 p-4">
                                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-ink text-[13px] font-bold text-white">{index + 1}</span>
                                <div>
                                    <p className="text-[15px] font-semibold">Punto {index + 1} · {point.name}</p>
                                    <p className="text-[13px] text-muted">Radio {point.radiusMeters} m</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-4 text-[13px] text-muted">Los puntos son fijos: en la demo no se editan.</p>
                    <Link href={routes.demoConsole} className="mt-4 flex h-13 items-center justify-center rounded-xl bg-blue-700 text-[15px] font-semibold text-white motion-safe:animate-[breathe_1.5s_ease-in-out_infinite]">Ver la demo</Link>
                    <Link href={routes.newSession} className="mt-2 flex h-11 items-center justify-center text-[15px] font-semibold text-blue-700">Crear mi propia sesión</Link>
                </section>
                <div className="isolate h-105 overflow-hidden rounded-[20px] border border-line bg-surface lg:h-auto lg:min-h-130 lg:flex-1">
                    <MapView points={mapPoints} />
                </div>
            </div>
        </div>
    )
}
