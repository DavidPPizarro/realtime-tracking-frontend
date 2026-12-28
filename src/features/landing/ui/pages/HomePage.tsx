import { AppShell } from "../../../../shared/ui/AppShell";
import { EngineStatus } from "../components/EngineStatus";
import { Hero } from "../components/Hero";
import { HowItWorks } from "../components/HowItWorks";

export function HomePage() {
    return (
        <AppShell>
            <div className="mx-auto w-full max-w-6xl py-6">
                <Hero />
                <HowItWorks />
                <EngineStatus status="running" /> 
            </div>
        </AppShell>
    )
}