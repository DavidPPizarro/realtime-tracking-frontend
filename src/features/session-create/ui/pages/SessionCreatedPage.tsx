import { AppShell } from "../../../../shared/ui/AppShell";
import { NextSteps } from "../components/NextSteps";
import { SessionIdCard } from "../components/SessionIdCard";
import { ShareLinkCard } from "../components/ShareLinkCard";

export function SessionCreatedPage() {
    return (
        <AppShell>
            <div className="mx-auto w-full max-w-4xl py-4">
                <ShareLinkCard url="http://localhost:5173/track/5a6439ff-5b23-4cfc-a755-8f2b90392cba" />
                <NextSteps />
                <SessionIdCard sessionId="5a6439ff-5b23-4cfc-a755-8f2b90392cba" />
            </div>
        </AppShell>
    );
}