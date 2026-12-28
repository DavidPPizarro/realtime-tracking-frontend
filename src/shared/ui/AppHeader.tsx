import { MapPin } from "lucide-react";
import { Link, useLocation } from "react-router";
import { StatusPill } from "./StatusPill";

const steps = [
    { label: "Crear sesión", to: "/sessions/new", section: "/sessions/new" },
    { label: "Compartir", to: "/sessions/created", section: "/sessions/created" },
    { label: "Simular", to: "/simulator/demo", section: "/simulator" },
    { label: "Vigilar", to: "/console", section: "/console" },
]

export function AppHeader() {
    const { pathname } = useLocation()
    const isConsole = pathname.startsWith("/console")

    return (
        <header className="flex min-h-16 flex-wrap items-center justify-between gap-2 border-b border-line bg-surface px-4 py-2 sm:px-6">
            <div className="flex flex-wrap items-center gap-3">
                <Link to="/" className="flex min-h-11 items-center gap-2.5">
                    <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-[10px] bg-ink text-white">
                        <MapPin className="size-4.5" />
                    </span>
                    <span className="text-[17px] font-bold">Tracking</span>
                </Link>
                {isConsole && (
                    <>
                        <span className="text-sm text-muted">Consola del operador</span>
                        <StatusPill label="Motor conectado 127.0.0.1:3000" tone="green" />
                    </>
                )}
            </div>
            <nav aria-label="Pasos" className="flex flex-wrap gap-1">
                {steps.map((step, index) => {
                    const isActive = pathname.startsWith(step.section)

                    return (
                        <Link
                            key={step.to}
                            to={step.to}
                            aria-current={isActive ? "page" : undefined}
                            className={`flex min-h-11 items-center gap-2 rounded-full pr-3.5 pl-2 text-sm font-semibold ${isActive ? "bg-blue-50 text-blue-700" : "text-muted hover:bg-slate-100"}`}
                        >
                            <span className={`flex size-6 items-center justify-center rounded-full text-xs ${isActive ? "bg-blue-700 text-white" : "bg-slate-200 text-slate-700"}`}>{index + 1}</span>
                            {step.label}
                        </Link>
                    )
                })}
            </nav>
        </header>
    )
}
