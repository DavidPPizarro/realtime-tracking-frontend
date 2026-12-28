export function EdgeCases() {
    return (
        <section className="rounded-[20px] border border-line bg-surface px-5 py-4.5">
            <h2 className="text-[15px] font-bold">Probar casos de borde</h2>
            <p className="mt-1 text-[13px] text-muted">Mandá una posición a propósito mala y mirá cómo responde el motor.</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
                {["Poca precisión", "Hora vieja", "Fuera de orden", "Sesión sin iniciar"].map((edgeCase) => (
                    <button
                        key={edgeCase}
                        type="button"
                        className="h-11 rounded-xl border border-slate-300 px-2.5 text-sm font-semibold"
                    >
                        {edgeCase}
                    </button>
                ))}
            </div>
        </section>
    )
}