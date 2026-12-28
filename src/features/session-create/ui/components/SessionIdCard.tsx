import { Copy } from "lucide-react";

export function SessionIdCard({ sessionId }: { sessionId: string }) {
 return (
    <section className="mt-4 flex flex-wrap items-center justify-between gap-2.5 rounded-[20px] border border-line bg-surface px-5 py-3.5">
        <div className="min-w-0">
            <p className="text-xs font-semibold text-muted">ID DE SESIÓN (para la API)</p>
            <p className="mt-0.5 break-all font-mono text-sm">{sessionId}</p>
        </div>
        <button type="button" className="flex h-11 items-center gap-2 rounded-xl border border-slate-300 px-5 text-sm font-semibold"><Copy className="size-4" />Copiar ID</button>
    </section>
 )
}