import Link from "next/link";
import { MapView } from "@/shared/ui/MapView";
import { ArrowRight } from "lucide-react";
import { routes } from "@/shared/config/routes";
import { DEMO_SESSION_ID } from "@/shared/config/demo";

export function Hero() {
    return (
        <section className="flex flex-col gap-10 lg:flex-row lg:items-center">
            <div className="min-w-0 lg:flex-1">
                <span className="rounded-full bg-blue-100 px-3.5 py-1.5 text-[13px] font-semibold text-blue-900">Motor de código abierto</span>
                <h1 className="mt-4.5 text-4xl font-bold leading-tight tracking-tight lg:text-5xl">Seguimiento en tiempo real, con puntos de control</h1>
                <p className="mt-4.5 text-[17px] leading-relaxed text-muted">Creás una sesión, definís los puntos por donde debe pasar, y cualquiera con el enlace ve el recorrido en vivo. Cuando se completa un punto, el motor avisa por webhook firmado.</p>
                <div className="mt-7 flex flex-wrap gap-3">
                    <Link className="flex h-12 items-center gap-2 rounded-xl bg-ink px-5 text-[15px] font-semibold text-white" href={routes.newSession}>Probar la demo en 2 minutos<ArrowRight className="size-5" /></Link>
                    <Link className="flex h-12 items-center rounded-xl border border-slate-300 bg-surface px-5 text-[15px] font-semibold" href={routes.console}>Abrir la consola</Link>
                </div>
                <p className="mt-3.5 text-[13px] text-muted">No necesitás un vehículo: la demo incluye un simulador que envía posiciones por vos.</p>
            </div>
            <div className="min-w-0 lg:flex-1 overflow-hidden rounded-[20px] border border-line bg-surface">
                <div className=" h-60"><MapView /></div>
                <div className="p-5">
                    <h2 className="text-base font-bold">¿Ya tenés un enlace de seguimiento?</h2>
                    <label className="mt-3 block text-[13px] font-semibold" htmlFor="tracking-link">Pegá el enlace o el ID</label>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                        <input className=" h-12 min-w-0 flex-1 basis-44 rounded-xl border border-slate-400 px-3.5 text-sm" type="text" id="tracking-link" />
                        <Link className="flex h-12 items-center rounded-xl border border-slate-300 bg-surface px-5 text-[15px] font-semibold" href={routes.tracking(DEMO_SESSION_ID)}>Ver recorrido</Link>
                    </div>
                </div>
            </div>
        </section>
    )
}