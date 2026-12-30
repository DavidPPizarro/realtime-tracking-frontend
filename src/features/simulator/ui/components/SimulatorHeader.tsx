'use client'

import { StatusPill } from "@/shared/ui/StatusPill";
import { useStartSession } from "../hooks/useStartSession";
import type { SessionStatus } from "@/shared/domain/session.types";

const statusPills = {
    CREATED: { label: 'Esperando inicio', tone: 'slate' },
    IN_PROGRESS: { label: 'En curso', tone: 'blue' },
    COMPLETED: { label: 'Finalizada', tone: 'green' },
} as const

export function SimulatorHeader({ sessionId, initialStatus }: { sessionId: string, initialStatus?: SessionStatus }) {

    const { start, status, isPending, error } = useStartSession(sessionId, initialStatus)

    return (
        <header className="flex flex-wrap items-center justify-between gap-3">
            <div>
                <h1 className="text-[26px] font-bold tracking-tight">Simulador</h1>
                <div
                    className="mt-1 flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[13px] text-muted">{sessionId.slice(0, 14)}…</span>
                    <StatusPill {...(status ? statusPills[status] : { label: 'Cargando…', tone: 'slate' as const })} />
                </div>
            </div>
            <div className="flex flex-wrap gap-2">
                <button
                    type="button"
                    onClick={start}
                    disabled={isPending || status !== 'CREATED'}
                    className="h-12 rounded-xl bg-ink px-5 text-[15px] font-semibold text-white disabled:bg-slate-200 disabled:text-slate-600"
                >
                    {isPending ? 'Iniciando…' : 'Iniciar sesión'}
                </button>
                <button type="button" className="h-12 rounded-xl bg-ink px-5 text-[15px] font-semibold text-white">Finalizar</button>
            </div>
            {error && <p role="alert" className="w-full text-sm font-semibold text-red-700">{error}</p>}
        </header>
    )
}