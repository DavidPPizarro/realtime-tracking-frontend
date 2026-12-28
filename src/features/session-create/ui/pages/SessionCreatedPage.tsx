import { NextSteps } from "../components/NextSteps";
import { SessionIdCard } from "../components/SessionIdCard";
import { ShareLinkCard } from "../components/ShareLinkCard";
import { routes } from "@/shared/config/routes";
import { siteUrl } from "@/shared/config/site";

export function SessionCreatedPage({ sessionId }: { sessionId: string }) {
    return (
        <div className="mx-auto w-full max-w-4xl py-4">
            <ShareLinkCard url={`${siteUrl}${routes.tracking(sessionId)}`} />
            <NextSteps sessionId={sessionId} />
            <SessionIdCard sessionId={sessionId} />
        </div>
    );
}