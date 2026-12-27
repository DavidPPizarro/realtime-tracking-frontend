import { useParams } from "react-router";
import { MapView } from "../../../../shared/ui/MapView";
import { StatusPill } from "../../../../shared/ui/StatusPill";
import { TrackingProgress } from "../components/TrackingProgress";
import { trackingStates } from "../tracking-view.mocks";
import { TrackingInvalid } from "../components/TrackingInvalid";
import { LockKeyhole } from "lucide-react";
import { TrackingSummary } from "../components/TrackingSummary";

export function TrackingPage() {

    const state = trackingStates.done

    const { sessionId } = useParams();
    if (sessionId === 'invalid') return <TrackingInvalid />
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
                {
                    state.banner && (
                        <p className={`absolute inset-x-4 top-18 rounded-xl px-3.5 py-2.5 text-sm font-medium shadow-md
                            lg:left-[calc(50%+12rem)] lg:right-auto lg:top-4 lg:w-max lg:max-w-md lg:-translate-x-1/2
                            ${state.banner.style}`}
                        >
                            {state.banner.text}
                        </p>
                    )}
                <div className="flex items-center justify-between gap-3 mt-4">
                    <StatusPill label={state.pill} tone={state.tone} />
                    <span className="text-muted text-sm">{state.updated}</span>
                </div>
                <div className="flex flex-col mt-3">
                    <h2 className="text-xl font-bold">{state.headline}</h2>
                    <p className="text-sm mt-1 text-muted">{state.detail}</p>
                </div>
                <TrackingProgress points={state.points} />
                {
                    state.summary ? (
                        <TrackingSummary items={state.summary} />
                    ) : (
                        <p className="flex items-start gap-2 mt-3 text-xs text-muted"><LockKeyhole aria-hidden="true" className="mt-px size-3.5 shrink-0" /> Cualquier persona con este enlace puede ver el recorrido.</p>
                    )
                }
            </section>
        </main>
    )
}
