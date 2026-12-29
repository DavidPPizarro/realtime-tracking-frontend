import { routes } from "@/shared/config/routes";
import { AppShell } from "@/shared/ui/AppShell";
import { StatusScreen } from "@/shared/ui/StatusScreen";
import Link from "next/link";

export default function NotFound() {
    return (
        <AppShell>
            <StatusScreen
                image="/illustrations/truck-lost.svg"
                imageAlt="Camión robot mirando un mapa con la ruta cortada"
                title="Página no encontrada"
                description="Revisá que el enlace esté completo o regresa al inicio."
            >
                <Link href={routes.home} className="inline-flex min-h-12 items-center rounded-xl border px-5 text-[15px] font-semibold border-slate-900 bg-slate-900 text-white">Ir al inicio</Link>
                <Link href={routes.console} className="inline-flex min-h-12 items-center rounded-xl border px-5 text-[15px] font-semibold  border-slate-300 bg-white text-slate-900">Abrir la consola</Link>
            </StatusScreen>
        </AppShell>
    )
}