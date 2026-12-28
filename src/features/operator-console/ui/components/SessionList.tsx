"use client"

import { Plus } from "lucide-react"
import { StatusPill } from "@/shared/ui/StatusPill"
import { useRef } from "react"
import { WatchSessionDialog } from "./WatchSessionDialog";

const sessions = [
    {
        id: 'sda445jmhds',
        info: '2 de 3 puntos - hace 3 s',
        isSelected: true
    },
    {
        id: '45a445jsmñs',
        info: '1 de 3 puntos - hace 3 s',
        isSelected: false
    }
]


export function SessionList() {
    const dialogRef = useRef<HTMLDialogElement>(null);

    return (
        <div className="flex flex-col gap-3">
            <h2 className="text-base font-bold">Sesiones vigiladas</h2>
            <div>
                <label htmlFor="search" className="text-sm font-semibold">Buscar por ID</label>
                <input type="text" name="search" id="search" className="rounded-lg border border-slate-400 h-10 w-full px-3 text-sm" placeholder="Primeros caracteres del ID" />
            </div>
            {
                sessions.map((session) => (
                    <button
                        key={session.id}
                        className={`flex flex-col border-2 rounded-lg p-3 gap-2 text-left ${session.isSelected
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-line '
                            } 
                            `}
                    >
                        <div className="flex flex-row items-center justify-between">
                            <div className="font-mono text-sm">{session.id}</div>
                            <StatusPill label='En curso' tone="blue" />
                        </div>
                        <div className="mt-1.5 text-sm text-muted">{session.info}</div>
                    </button>
                )
                )
            }
            <button onClick={() => dialogRef.current?.showModal()}
                className="flex min-h-11 items-center justify-center gap-2 border border-ink text-sm rounded-lg font-semibold">
                <Plus aria-hidden="true" className="size-4" />
                Vigilar sesión por ID
            </button>
            <WatchSessionDialog ref={dialogRef} />
        </div>

    )
}