'use client'

import Link from 'next/link'
import { useState } from 'react'
import { routes } from '@/shared/config/routes'
import { MapView } from '@/shared/ui/MapView'
import { DEMO_POINTS } from '../../domain/demo-route.constants'
import { DemoEdgeCases } from '../components/DemoEdgeCases'
import { DemoEventList } from '../components/DemoEventList'
import { useDemoRun } from '../hooks/useDemoRun'

const titles = {
    running: { title: 'Consola en vivo', detail: 'Se reproduce sola. No hace falta tocar nada.' },
    done: { title: 'Demo completada', detail: 'El recorrido terminó y la sesión quedó finalizada.' },
    error: { title: 'La demo se interrumpió', detail: 'No se pudo hablar con el motor. Verificá que esté levantado.' },
}

function DemoRun({ onRepeat }: { onRepeat: () => void }) {
    const { position, entries, completed, phase, availableCases, sendCase } = useDemoRun()
    const points = DEMO_POINTS.map((point, index) => ({ ...point, label: index + 1, completed: completed.includes(index + 1) }))
    const actionClass = 'flex h-11 items-center rounded-xl border border-slate-300 bg-surface px-6 text-[15px] font-semibold'

    return (
        <div className="mx-auto w-full max-w-6xl py-3">
            <header className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-[28px] font-bold tracking-tight">{titles[phase].title}</h1>
                    <p className="mt-1 text-[15px] text-muted">{titles[phase].detail}</p>
                </div>
                {phase === 'running' ? (
                    <Link href={routes.demo} className={actionClass}>Salir</Link>
                ) : (
                    <button type="button" onClick={onRepeat} className={actionClass}>Repetir demo</button>
                )}
            </header>
            <div className="mt-5 flex flex-col gap-4 lg:flex-row">
                <div className="flex min-w-0 flex-col gap-4 lg:flex-1">
                    <div className="isolate h-105 overflow-hidden rounded-[20px] border border-line bg-surface lg:h-125">
                        <MapView points={points} vehicle={position ?? undefined} />
                    </div>
                    <section className="rounded-[20px] border border-line bg-surface p-5">
                        <div className="flex justify-between gap-3">
                            <p className="text-[15px] font-bold">{completed.length} de {DEMO_POINTS.length} puntos</p>
                            <p className="text-[13px] text-muted">
                                {completed.length < DEMO_POINTS.length ? `Siguiente: Punto ${completed.length + 1}` : 'Recorrido completo'}
                            </p>
                        </div>
                        <div className="mt-3 h-2 rounded bg-slate-200">
                            <div
                                className={`h-2 rounded transition-all duration-700 ${phase === 'done' ? 'bg-green-700' : 'bg-blue-700'}`}
                                style={{ width: `${(completed.length / DEMO_POINTS.length) * 100}%` }}
                            />
                        </div>
                    </section>
                </div>
                <aside className="flex flex-col gap-4 lg:w-90">
                    <DemoEdgeCases available={availableCases} onSend={sendCase} />
                    <div className="flex max-h-120 flex-col rounded-[20px] border border-line bg-surface p-5">
                    <h2 className="text-[15px] font-bold">Lo que hace el motor</h2>
                    <div className="min-h-0 flex-1 overflow-y-auto">
                        <DemoEventList entries={entries} />
                    </div>
                    {phase === 'done' && (
                        <Link href={routes.newSession} className="mt-3 flex h-11 shrink-0 items-center justify-center rounded-xl bg-ink text-[15px] font-semibold text-white">Crear mi propia sesión</Link>
                    )}
                    </div>
                </aside>
            </div>
        </div>
    )
}

export function DemoConsolePage() {
    const [run, setRun] = useState(0)

    return <DemoRun key={run} onRepeat={() => setRun(run + 1)} />
}
