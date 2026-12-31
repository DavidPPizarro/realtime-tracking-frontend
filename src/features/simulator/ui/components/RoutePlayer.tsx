import { Pause, RotateCcw } from "lucide-react";
import { MapView } from "@/shared/ui/MapView";
import type { MapPoint } from "@/shared/ui/LeafletMap";

type RoutePlayerProps = {
    points?: MapPoint[]
    canSend: boolean
    onSend: () => void
}

export function RoutePlayer({ points, canSend, onSend }: RoutePlayerProps) {
    return (
        <section className="overflow-hidden rounded-[20px] border border-line bg-surface">
            <div className="h-105"><MapView points={points} /></div>
            <div className="p-5">
                <div className="flex justify-between text-[13px] font-semibold">
                    <div>Muestra 14 de 30</div>
                    <div>Punto 2 de 3</div>
                </div>
                <div className="mt-2 h-2 rounded bg-slate-200">
                    <div className="h-2 w-[47%] rounded bg-blue-700"></div>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button type="button" className="flex h-12 items-center gap-2 rounded-xl bg-ink px-5 text-[15px] font-semibold text-white"><Pause className="size-4.5" />Pausar</button>
                    <button type="button" className="flex h-12 items-center gap-2 rounded-xl border border-slate-300 px-5 text-[15px] font-semibold"><RotateCcw className="size-4.5" />Reiniciar</button>
                    <div role="group" aria-label="Velocidad" className="inline-flex gap-0.5 rounded-xl bg-slate-200 p-0.5">
                        {["1×", "2×", "5×"].map((speed) => (
                            <button
                                key={speed}
                                type="button"
                                aria-pressed={speed === "2×"}
                                className="h-11 min-w-13 rounded-[9px] text-sm font-bold aria-pressed:bg-surface aria-pressed:shadow"
                            >
                                {speed}
                            </button>
                        ))}
                    </div>
                    <button
                        type="button"
                        onClick={onSend}
                        disabled={!canSend}
                        className="ml-auto flex h-12 items-center rounded-xl bg-blue-700 px-5 text-[15px] font-semibold text-white disabled:opacity-60"
                    >
                        Enviar posición
                    </button>
                </div>
                <h2 className="mt-4.5 text-[15px] font-bold">Recorrido automático</h2>
                <p className="mt-1 text-[13px] text-muted">Envía una posición cada pocos segundos siguiendo los puntos en orden.</p>
            </div>

        </section>
    )
}