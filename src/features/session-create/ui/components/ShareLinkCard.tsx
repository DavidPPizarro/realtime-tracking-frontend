import { Check, Copy, Lock } from "lucide-react";
import { StatusPill } from "../../../../shared/ui/StatusPill";

export function ShareLinkCard({ url }: { url: string }) {
    return (
        <section className="flex flex-col items-center bg-surface border border-line p-8 text-center rounded-[20px]">
            <span className="flex size-16 items-center justify-center rounded-full bg-green-100 text-green-700"><Check  className="size-8" /></span>
            <h1 className="mt-3.5 mb-2.5 text-[28px] font-bold tracking-tight">Sesión creada</h1>
            <StatusPill label="Esperando inicio" tone="slate" />
            <div className="mt-5 w-full rounded-2xl border border-line bg-slate-50 p-4 text-left">
                <p className="text-xs font-bold tracking-wide text-muted">ENLACE DE SEGUIMIENTO (SOLO LECTURA)</p>
                <div className="mt-2 flex flex-wrap items-center gap-2.5">
                    <span className="min-w-0 flex-1 basis-64 break-all font-mono text-sm">{url}</span>
                    <button type="button" className="flex h-12 items-center gap-2 rounded-xl bg-ink px-5 text-[15px] font-semibold text-white">
                        <Copy className="size-4" />
                        Copiar enlace
                    </button>
                </div>
            </div>
            <p className="mt-3 flex items-start gap-2 text-[13px] text-muted">
                <Lock className="size-4 shrink-0" />Quien tenga este enlace puede ver el recorrido. No hay inicio de sesión: tratá el enlace como una contraseña.
            </p>
        </section>
    )
}