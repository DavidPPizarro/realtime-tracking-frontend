import { MapView } from "../../../../shared/ui/MapView";
import { LiveEvents } from "./LiveEvents";
import { SessionHeader } from "./SessionHeader";
import { SessionList } from "./SessionList";
import { SessionProgress } from "./SessionProgress";
import { SessionStats } from "./SessionStats";

export function ConsoleLayout() {
    return (
        <div className="flex flex-col gap-4 items-start lg:flex-row">
            <aside className="w-full rounded-xl bg-surface p-4 lg:w-72"><SessionList /></aside>
            <section className="flex w-full min-w-0 flex-1 flex-col gap-4">
                <SessionHeader />
                <div className="isolate h-110 overflow-hidden rounded-xl">
                    <MapView />
                </div>
                <SessionStats />
            </section>
            <div className="flex w-full flex-col gap-4 lg:w-80">
                <aside className="rounded-xl bg-surface p-4">
                    <SessionProgress />
                </aside>
                <aside className="rounded-xl bg-surface p-4">
                    <LiveEvents />
                </aside>
            </div>
        </div>
    )

}