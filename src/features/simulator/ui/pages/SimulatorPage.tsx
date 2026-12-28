import { SimulatorHeader } from "../components/SimulatorHeader";
import { RoutePlayer } from "../components/RoutePlayer";
import { EdgeCases } from "../components/EdgeCases";
import { EngineResponses } from "../components/EngineResponses";

export function SimulatorPage({ sessionId }: { sessionId: string }) {
    return (
        <div className="mx-auto w-full max-w-6xl py-3">
            <SimulatorHeader sessionId={sessionId} />
            <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-start">
                <div className="min-w-0 lg:flex-1"><RoutePlayer /></div>
                <aside className="flex flex-col gap-4 lg:w-80">
                    <EdgeCases />
                    <EngineResponses />
                </aside>
            </div>
        </div>
    )
}