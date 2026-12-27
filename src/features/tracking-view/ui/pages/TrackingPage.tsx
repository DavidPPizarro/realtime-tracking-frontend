import { MapView } from "../../../../shared/ui/MapView";
import { StatusPill } from "../../../../shared/ui/StatusPill";
import { TrackingProgress } from "../components/TrackingProgress";
import { trackingStates } from "../tracking-view.mocks";

export function TrackingPage() {

    const state = trackingStates.live
    return (
        <main className="relative flex h-dvh flex-col overflow-hidden lg:flex-row-reverse">
            <div className="isolate flex-1">
                <MapView zoomControl={false} />
            </div>
            <section className="z-10 -mt-6 rounded-t-3xl bg-surface px-5 pt-3 pb-4 shadow-lg lg:mt-0 lg:w-96 lg:overflow-y-auto lg:rounded-none lg:p-6">
                <div aria-hidden="true" className="mx-auto mb-3.5 h-1 w-10 rounded-full bg-slate-300 lg:hidden"></div>
                <header className="absolute inset-x-4 top-4 flex h-11 items-center justify-between gap-3 rounded-full bg-surface px-4 shadow-md lg:static lg:h-auto lg:rounded-none lg:border-b lg:border-line lg:shadow-none lg:px-0 lg:pb-4">
                    <h1 className="text-sm font-semibold">Seguimiento de tu recorrido</h1>
                    <div className="font-mono text-xs text-muted">#5A6439FF</div>
                </header>
                <div className="flex items-center justify-between gap-3 mt-4">
                    <StatusPill label={state.pill} tone={state.tone} />
                    <span className="text-muted text-sm">{state.updated}</span>
                </div>
                <div className="flex flex-col mt-3">
                    <h2 className="text-xl font-bold">{state.headline}</h2>
                    <p className="text-sm mt-1 text-muted">{state.detail}</p>
                </div>
                <TrackingProgress />
                <p className="mt-3 text-xs text-muted">🔒 Cualquier persona con este enlace puede ver el recorrido.</p>
            </section>
        </main>
    )
}
