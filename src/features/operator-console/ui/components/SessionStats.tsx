const stats = [
    {
        label: 'Última posición',
        value: '10.0099, 10.0000',
        detail: 'tal, lon'
    },
    {
        label: 'Precisión',
        value: '+-5 m',
        detail: 'límite aceptado: 50 m'
    },
    {
        label: 'Actualizado',
        value: 'hace 3 s',
        detail: '21:14:02'
    },
    {
        label: 'Conexión',
        value: 'Suscrito',
        detail: 'Socket.IO - sin pérdidas'
    },
]

export function SessionStats() {
    return (
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
            {stats.map((stat) => (
                <div key={stat.value} className="bg-surface rounded-xl px-4 py-3.5">
                    <div className="text-xs font-semibold text-muted">
                        {stat.label}
                    </div>
                    <div className="mt-1 text-base font-bold font-mono">
                        {stat.value}
                    </div>
                    <div className="mt-0.5 text-xs text-muted">
                        {stat.detail}
                    </div>
                </div>
            )
            )
            }
        </div>
    )
}