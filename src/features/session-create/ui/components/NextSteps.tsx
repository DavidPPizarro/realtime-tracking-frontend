import Link from "next/link"
import { Eye, MapPin, Send } from "lucide-react"
import { routes } from "@/shared/config/routes"

const getSteps = (sessionId: string) => [
    {
        icon: <Eye className="size-5" />,
        title: "1. Abrí el enlace como lo vería tu cliente",
        description: "Verás «Esperando inicio». Probalo en el celular o en otra pestaña.",
        action: "Ver como cliente",
        href: routes.tracking(sessionId),
    },
    {
        icon: <Send className="size-5" />,
        title: "2. Iniciá la sesión y enviá posiciones",
        description: "El simulador recorre los puntos por vos, sin necesitar un dispositivo.",
        action: "Abrir simulador",
        href: routes.simulator(sessionId),
    },
    {
        icon: <MapPin className="size-5" />,
        title: "3. Mirá todo desde la consola",
        description: "Posición, progreso y cada evento en vivo.",
        action: "Abrir consola",
        href: routes.console,
    },
]

export function NextSteps({ sessionId }: { sessionId: string }) {
    return (
        <section className="mt-7">
            <h2 className="mb-3.5 text-lg font-bold">Qué hacer ahora</h2>
            <div className="grid gap-4 sm:grid-cols-3">
                {getSteps(sessionId).map((step) => (
                    <article key={step.action} className="flex flex-col items-start rounded-[20px] border border-line bg-surface p-5">
                        <span className="flex size-11 items-center justify-center rounded-[14px] bg-blue-100 text-blue-700">{step.icon}</span>
                        <h3 className="mt-3.5 text-[15px] font-bold">{step.title}</h3>
                        <p className="mt-1.5 mb-4 flex-1 text-sm text-muted">{step.description}</p>
                        <Link className="flex h-11 w-full items-center justify-center rounded-xl border border-slate-300 text-sm font-semibold" href={step.href}>{step.action}</Link>
                    </article>
                ))}
            </div>
        </section>
    )
}