import { Eye, MapPin, Send, Share2 } from "lucide-react"

const steps = [
    {
        icon: <MapPin className="size-5" />,
        title: "1. Crear",
        description: "Definí los puntos de control: latitud, longitud y radio.",
    },
    {
        icon: <Share2 className="size-5" />,
        title: "2. Compartir",
        description: "Copiás el enlace de seguimiento y se lo mandás a quien lo necesite.",
    },
    {
        icon: <Send className="size-5" />,
        title: "3. Enviar posiciones",
        description: "Un dispositivo (o el simulador) manda su ubicación al motor.",
    },
    {
        icon: <Eye className="size-5" />,
        title: "4. Seguir",
        description: "El cliente ve el mapa en vivo y vos ves cada evento en la consola.",
    },
]

export function HowItWorks() {
    return (
        <section className="mt-10">
            <h2 className="mb-4 text-[22px] font-bold">Cómo funciona</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((step, index) => (
                    <article key={index} className="flex flex-col items-start rounded-[20px] border border-line bg-surface p-5">
                        <span className="flex size-11 items-center justify-center rounded-[14px] bg-blue-100 text-blue-700">{step.icon}</span>
                        <h3 className="mt-3.5 text-[15px] font-bold">{step.title}</h3>
                        <p className="mt-1.5 text-sm text-muted">{step.description}</p>
                    </article>
                ))}
            </div>
        </section>
    )
}