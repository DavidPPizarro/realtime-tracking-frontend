import { MapPinXInside } from "lucide-react";

export function TrackingInvalid(){
    return(
        <main className="flex h-dvh flex-col items-center justify-center px-8 text-center">
            <div aria-hidden="true" className="flex size-18 items-center justify-center rounded-full bg-line"><MapPinXInside className="size-8 text-slate-700" /></div>
            <h1 className="mt-5 text-xl font-bold">No encontramos este recorrido</h1>
            <p className="mt-2 max-w-sm text-sm text-muted">Revisa que el enlace esté completo o pide uno nuevo a quien te lo envió.</p>
            <button className="mt-6 min-h-12 rounded-full bg-ink px-7 text-sm font-semibold text-white">Reintentar</button>
        </main>
    )
}