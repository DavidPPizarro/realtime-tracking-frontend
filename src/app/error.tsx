"use client";

import { routes } from "@/shared/config/routes";
import { AppShell } from "@/shared/ui/AppShell";
import { StatusScreen } from "@/shared/ui/StatusScreen";
import Link from "next/link";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {

    const digest = error instanceof Error ? (error as Error & { digest?: string }).digest : undefined;
    
    return (
        <AppShell>
            <StatusScreen
                image="/illustrations/truck-broken.svg"
                imageAlt="Camión robot desorientado pidiendo ayuda con un cartel de sos"
                title="Algo se rompió en el camino"
                description="No pudimos mostrar esta pantalla. Probá de nuevo y, si sigue fallando, volvé al inicio."
                footnote={digest ? `Código para soporte: ${digest}` : undefined}
            >
                <button type="button" onClick={() => retry()} className="inline-flex min-h-12 items-center rounded-xl border px-5 text-[15px] font-semibold border-slate-900 bg-slate-900 text-white">Reintentar</button>
                <Link href={routes.home} className="inline-flex min-h-12 items-center rounded-xl border px-5 text-[15px] font-semibold  border-slate-300 bg-white text-slate-900">Ir al inicio</Link>
            </StatusScreen>
        </AppShell>
    )
}