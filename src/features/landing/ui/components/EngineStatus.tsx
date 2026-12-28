import { CircleAlert, CircleCheck } from "lucide-react";

export function EngineStatus({ status }: { status: "running" | "stopped" }) {
    const isRunning = status === "running"
    const Icon = isRunning ? CircleCheck : CircleAlert

    return (
        <section className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 rounded-[20px] border border-line bg-surface px-5 py-4">
            <span aria-hidden="true" className={`flex size-11 shrink-0 items-center justify-center rounded-[14px] ${isRunning ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                <Icon className="size-5.5" />
            </span>
            <div className="min-w-0 flex-1 basis-56">
                <p className="text-[15px] font-bold">{isRunning ? "Motor conectado" : "Motor desconectado"}</p>
                <p className="mt-0.5 text-[13px] text-muted">
                    {isRunning
                        ? <>Listo para crear sesiones en <span className="font-mono">127.0.0.1:3000</span></>
                        : "Levantalo desde la carpeta del motor para probar la demo."}
                </p>
            </div>
            {!isRunning && <code className="rounded-[10px] bg-ink px-3.5 py-2.5 font-mono text-[13px] text-white">npm run start:dev</code>}
        </section>
    )
}
