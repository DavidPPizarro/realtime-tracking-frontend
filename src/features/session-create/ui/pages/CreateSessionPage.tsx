import { ArrowRight, Plus } from "lucide-react";
import { Link } from "react-router";
import { CheckpointCard } from "../components/CheckpointCard";
import { AppShell } from "../../../../shared/ui/AppShell";
import { MapView } from "../../../../shared/ui/MapView";

const mockCheckpoints = [
    { number: 1, latitude: "10.0000", longitude: "10.0100", radius: "50" },
    { number: 2, latitude: "10.0100", longitude: "10.0300", radius: "20" },
    { number: 3, latitude: "10.0200", longitude: "10.0400", radius: "80" },
]

export function CreateSessionPage() {
    return (
        <AppShell>
            <div className="mx-auto w-full max-w-6xl py-3">
                <h1 className="text-[28px] font-bold tracking-tight">Crear una sesión de seguimiento</h1>
                <p className="mt-1.5 text-[15px] text-muted">Los puntos se completan en orden. Si un punto se omite, la sesión queda esperándolo.</p>
                <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-start">
                    <section className="flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-5 lg:flex-1">
                        {mockCheckpoints.map((checkpoint) => (
                            <CheckpointCard
                                key={checkpoint.number}
                                number={checkpoint.number}
                                latitude={checkpoint.latitude}
                                longitude={checkpoint.longitude}
                                radius={checkpoint.radius}
                            />
                        ))}
                        <button type="button" className="flex h-12 items-center justify-center gap-2 rounded-xl border border-dashed border-slate-500 text-sm font-semibold w-full"><Plus className="size-4.5" />Agregar punto</button>
                        <div className="mt-2 flex justify-end gap-2.5">
                            <Link to="/" className="flex h-12 items-center rounded-xl border border-slate-300 bg-surface px-5 text-[15px] font-semibold">Cancelar</Link>
                            <Link to="/sessions/created" className="flex h-12 items-center gap-2 rounded-xl bg-ink px-5 text-[15px] font-semibold text-white">Crear sesión <ArrowRight className="size-4.5" /></Link>
                        </div>
                    </section>
                    <aside className="overflow-hidden rounded-[20px] border border-line bg-surface lg:w-104">
                        <div className="flex items-center justify-between px-5 py-4">
                            <h2 className="text-[15px] font-bold">Vista previa</h2>
                            <span className=" text-[13px] text-muted">3 puntos</span>
                        </div>
                        <div className="h-105">
                            <MapView />  
                        </div>
                        <p className="px-5 py-4 text-[13px] text-muted">Un punto se completa cuando llega una posición con precisión de 50 m o mejor dentro de su radio.</p>
                    </aside>
                </div>
            </div>
        </AppShell>
    );
};

