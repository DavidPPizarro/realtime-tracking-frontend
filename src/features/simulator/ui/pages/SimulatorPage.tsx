'use client'

import { SimulatorHeader } from "../components/SimulatorHeader";
import { RoutePlayer } from "../components/RoutePlayer";
import { EdgeCases } from "../components/EdgeCases";
import { EngineResponses } from "../components/EngineResponses";
import { useSession } from "@/shared/ui/useSession";
import { useSendLocation } from "../hooks/useSendLocation";
import { useStartSession } from "../hooks/useStartSession";

export function SimulatorPage({ sessionId }: { sessionId: string }) {

    const { session, error } = useSession(sessionId)
    const points = session?.checkpoints.map((checkpoint) => ({...checkpoint, label: checkpoint.sequence}))

    const { start, status, isPending, error: startError } = useStartSession(sessionId, session?.status)
    const { send, responses } = useSendLocation(sessionId)
    const completedIds = [
        ...(session?.completedCheckpointIds ?? []),
        ...responses.flatMap((response) => response.result?.completedCheckpoint?.id ?? []),
    ]
    const nextCheckpoint = session?.checkpoints.find((checkpoint) => !completedIds.includes(checkpoint.id))

    function handleSend() {
        if (nextCheckpoint) send(nextCheckpoint.latitude, nextCheckpoint.longitude)
    }

    return (
        <div className="mx-auto w-full max-w-6xl py-3">
            <SimulatorHeader sessionId={sessionId} status={status} isPending={isPending} error={startError} onStart={start} />
            <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-start">
                <div className="min-w-0 lg:flex-1"><RoutePlayer points={points} canSend={status === 'IN_PROGRESS' && Boolean(nextCheckpoint)} onSend={handleSend} /></div>
                <aside className="flex flex-col gap-4 lg:w-80">
                    <EdgeCases />
                    <EngineResponses />
                </aside>
            </div>
            {error && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{error}</p>}
        </div>
    )
}