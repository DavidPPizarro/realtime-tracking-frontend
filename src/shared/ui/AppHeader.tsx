"use client"

import { MapPin } from "lucide-react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { StatusPill } from "./StatusPill";
import { routes } from "@/shared/config/routes";

const steps = [
    { label: "Crear sesión", href: () => routes.newSession, isActive: (path: string) => path === routes.newSession },
    { label: "Compartir", href: (id?: string) => id && routes.session(id), isActive: (path: string) => path.startsWith("/sessions/") && path !== routes.newSession && !path.endsWith("/simulator") },
    { label: "Simular", href: (id?: string) => id && routes.simulator(id), isActive: (path: string) => path.endsWith("/simulator") },
    { label: "Vigilar", href: () => routes.console, isActive: (path: string) => path.startsWith(routes.console) },
]

export function AppHeader() {
    const pathname = usePathname()
    const isDemo = pathname === routes.demo || pathname === routes.demoConsole
    const isConsole = !isDemo && pathname.startsWith(routes.console)
    const { sessionId } = useParams<{ sessionId?: string }>()

    return (
        <header className="flex min-h-16 flex-wrap items-center justify-between gap-2 border-b border-line bg-surface px-4 py-2 sm:px-6">
            <div className="flex flex-wrap items-center gap-3">
                <Link href={routes.home} className="flex min-h-11 items-center gap-2.5">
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
            {isDemo ? <StatusPill label="Modo demo" tone="blue" /> : <nav aria-label="Pasos" className="flex flex-wrap gap-1">
                {steps.map((step, index) => {
                    const isActive = step.isActive(pathname)
                    const href = step.href(sessionId)
                    const base = "flex min-h-11 items-center gap-2 rounded-full pr-3.5 pl-2 text-sm font-semibold"
                    const content = (
                        <>
                            <span className={`flex size-6 items-center justify-center rounded-full text-xs ${isActive ? "bg-blue-700 text-white" : "bg-slate-200 text-slate-700"}`}>{index + 1}</span>
                            {step.label}
                        </>
                    )

                    if (!href) {
                        return (
                            <span key={step.label} aria-disabled="true" className={`${base} text-muted opacity-50`}>
                                {content}
                            </span>
                        )
                    }

                    return (
                        <Link
                            key={step.label}
                            href={href}
                            aria-current={isActive ? "page" : undefined}
                            className={`${base} ${isActive ? "bg-blue-50 text-blue-700" : "text-muted hover:bg-slate-100"}`}
                        >
                            {content}
                        </Link>
                    )
                })}
            </nav>}
        </header>
    )
}
