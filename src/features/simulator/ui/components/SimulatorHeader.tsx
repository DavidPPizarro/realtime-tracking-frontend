import { StatusPill } from "../../../../shared/ui/StatusPill";

export function SimulatorHeader({ sessionId }: { sessionId: string }) {
    return (
        <header className="flex flex-wrap items-center justify-between gap-3">
            <div>
                <h1 className="text-[26px] font-bold tracking-tight">Simulador</h1>
                <div className="mt-1 flex flex-wrap items-center gap-2.5"><span className="font-mono text-[13px] text-muted">{sessionId.slice(0, 14)}…</span> <StatusPill label="En curso" tone="blue" /></div>
            </div>
            <div className="flex flex-wrap gap-2">
                <button type="button" className="h-12 rounded-xl bg-slate-200 px-5 text-[15px] font-semibold text-slate-600" disabled>Iniciar sesión</button>
                <button type="button" className="h-12 rounded-xl bg-ink px-5 text-[15px] font-semibold text-white">Finalizar</button>
            </div>
        </header>
    )
}