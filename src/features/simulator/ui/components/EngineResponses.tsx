const responses = [
    { time: "21:14:02", tag: "Aceptada", color: "bg-green-100 text-green-900", title: "Posición aceptada", detail: "10.0099, 10.0000 · ±5 m" },
    { time: "21:14:04", tag: "Rechazada", color: "bg-amber-100 text-amber-900", title: "Rechazada: inaccurate", detail: "La precisión (120 m) supera el máximo de 50 m." },
    { time: "21:14:05", tag: "Rechazada", color: "bg-amber-100 text-amber-900", title: "Rechazada: stale", detail: "La hora de la posición es más vieja que la última." },
    { time: "21:14:06", tag: "Error", color: "bg-red-100 text-red-900", title: "409 · SESSION_NOT_IN_PROGRESS", detail: "La sesión no está en curso: iniciala antes de enviar posiciones." },
]

export function EngineResponses() {
    return (
        <section className="rounded-[20px] border border-line bg-surface px-5 pt-4.5 pb-2">
            <h2 className="mb-2.5 text-[15px] font-bold">Respuestas del motor</h2>
            <ul>
                {responses.map((response, index) => (
                    <li key={index} className="border-t border-line py-3">
                        <div className="flex items-center justify-between gap-2">
                            <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${response.color}`}>{response.tag}</span>
                            <span className="font-mono text-xs text-slate-700">{response.time}</span>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold wrap-break-word">{response.title}</p>
                        <p className="text-[13px] text-muted">{response.detail}</p>
                    </li>
                )

                )}
            </ul>
        </section>
    )
}