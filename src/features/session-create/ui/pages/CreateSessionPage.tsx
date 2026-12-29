'use client'

import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { CheckpointCard } from "../components/CheckpointCard";
import { MapView } from "@/shared/ui/MapView";
import { routes } from "@/shared/config/routes";
import { useState } from "react";
import { CheckpointDraft, CheckpointField } from "../checkpoint-draft.types";
import { useCreateSession } from "../hooks/useCreateSession";
import { isValidCheckpoint } from "../../domain/checkpoint.rules";

const initialDrafts = [
    { key: 1, latitude: "-12.0464", longitude: "-77.0428", radius: "50" },
    { key: 2, latitude: "-12.0561", longitude: "-77.0296", radius: "20" },
    { key: 3, latitude: "-12.0633", longitude: "-77.0378", radius: "80" },
]

function toNumber(value: string) {
    return value.trim() === '' ? NaN : Number(value)
}

export function CreateSessionPage() {

    const [drafts, setDrafts] = useState<CheckpointDraft[]>(initialDrafts)
    const { submit, isPending, error } = useCreateSession()
    const checkpoints = drafts.map((draft, index) => ({
        label: index + 1,
        latitude: toNumber(draft.latitude),
        longitude: toNumber(draft.longitude),
        radiusMeters: toNumber(draft.radius),
    }))

    function handleSubmit() {
        submit(checkpoints)
    }

    function addDraft() {
        setDrafts((current) => {
            const key = Math.max(0, ...current.map((draft) => draft.key)) + 1
            return [...current, { key, latitude: '', longitude: '', radius: '50' }]
        })
    }

    function updateDraft(key: number, field: CheckpointField, value: string) {
        setDrafts((current) => current.map((draft) => (draft.key === key ? { ...draft, [field]: value } : draft)))
    }

    function removeDraft(key: number) {
        setDrafts((current) => current.filter((draft) => draft.key !== key))
    }

    return (
        <div className="mx-auto w-full max-w-6xl py-3">
            <h1 className="text-[28px] font-bold tracking-tight">Crear una sesión de seguimiento</h1>
            <p className="mt-1.5 text-[15px] text-muted">Los puntos se completan en orden. Si un punto se omite, la sesión queda esperándolo.</p>
            <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-start">
                <section className="flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-5 lg:flex-1">
                    {drafts.map((draft, index) => (
                        <CheckpointCard
                            key={draft.key}
                            number={index + 1}
                            latitude={draft.latitude}
                            longitude={draft.longitude}
                            radius={draft.radius}
                            onChange={(field, value) => updateDraft(draft.key, field, value)}
                            onRemove={() => removeDraft(draft.key)}
                        />
                    ))}
                    <button
                        type="button"
                        className="flex h-12 items-center justify-center gap-2 rounded-xl border border-dashed border-slate-500 text-sm font-semibold w-full"
                        onClick={addDraft}
                    >
                        <Plus className="size-4.5" />
                        Agregar punto
                    </button>
                    {error && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}
                    <div className="mt-2 flex justify-end gap-2.5">
                        <Link
                            href={routes.home}
                            className="flex h-12 items-center rounded-xl border border-slate-300 bg-surface px-5 text-[15px] font-semibold">
                            Cancelar
                        </Link>
                        <button
                            type="button"
                            onClick={handleSubmit}
                            disabled={isPending}
                            className="flex h-12 items-center gap-2 rounded-xl bg-ink px-5 text-[15px] font-semibold text-white disabled:opacity-60"
                        >
                            {isPending ? 'Creando…' : 'Crear sesión'}
                            <ArrowRight className="size-4.5" />
                        </button>
                    </div>
                </section>
                <aside className="overflow-hidden rounded-[20px] border border-line bg-surface lg:w-104">
                    <div className="flex items-center justify-between px-5 py-4">
                        <h2 className="text-[15px] font-bold">Vista previa</h2>
                        <span className=" text-[13px] text-muted">{drafts.length} puntos</span>
                    </div>
                    <div className="h-105">
                        <MapView points={checkpoints.filter(isValidCheckpoint)} />
                    </div>
                    <p className="px-5 py-4 text-[13px] text-muted">Un punto se completa cuando llega una posición con precisión de 50 m o mejor dentro de su radio.</p>
                </aside>
            </div>
        </div>
    );
};

