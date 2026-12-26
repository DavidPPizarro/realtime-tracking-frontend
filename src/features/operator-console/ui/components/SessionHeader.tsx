export function SessionHeader() {
    return (
        <section className="flex flex-wrap items-center justify-between bg-surface rounded-xl gap-3 px-5 py-4">
            <div className="min-w-0">
                <span className="text-xs block font-semibold tracking-wide text-muted">SESIÓN</span>
                <span className=" break-all block font-mono text-sm">ofnas7324d-okjidsia43ñ-sadsakjf</span>
            </div>
            <div className="flex flex-wrap flex-row gap-2 items-center">
                <div className="rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold text-blue-900">En curso</div>
                <button className="min-h-11 font-semibold border  border-slate-400 px-4 rounded-lg text-sm">Copiar enlace de seguimiento</button>
                <button className="min-h-11 bg-line text-muted px-4 rounded-lg font-semibold text-sm" disabled>Iniciar</button>
                <button className="min-h-11 bg-ink px-5 rounded-lg text-white font-semibold text-sm">Finalizar</button>

            </div>
        </section>
    )
}