//import type { ReactNode } from "react";

import { StatusPill } from "./StatusPill";

// type AppHeaderProps = {
//     title: string
//     subtitle?: string
//     actions?: ReactNode
// }

export function AppHeader() {
    return (
        <header className="flex flex-wrap items-center justify-between min-h-14 border-b border-line bg-surface px-6 py-2 ">
            <div className="flex gap-3 items-center">
                <span className="size-7 rounded-lg bg-ink" aria-hidden="true"/>
                <span className="text-base font-bold">Tracking</span>
                <span className="text-sm text-muted">Consola del operador</span>
            </div>
            <StatusPill label="Motor conectado 127.0.0.1:3000" tone="green" />
        </header>
    )
}