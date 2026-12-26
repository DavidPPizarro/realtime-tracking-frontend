import { SessionHeader } from "./SessionHeader";
import { SessionList } from "./SessionList";

export function ConsoleLayout() {
    return (
        <div className="flex flex-col gap-4 items-start lg:flex-row">
            <aside className="w-full rounded-xl bg-surface p-4 lg:w-72"><SessionList/></aside>
            <section className="w-full min-w-0 flex-1"><SessionHeader /></section>
            <aside className="w-full rounded-xl bg-surface p-4 lg:w-80">asdasgfdgdfgfddasdas</aside>
        </div>
    )

}