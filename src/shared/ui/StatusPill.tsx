const tones = {
    blue: 'bg-blue-100 text-blue-900',
    green: 'bg-green-100 text-green-900',
    amber: 'bg-amber-100 text-amber-900',
    slate: 'bg-slate-100 text-slate-900'
}

export function StatusPill({ label, tone }: { label: string, tone: keyof typeof tones }){
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
            <span aria-hidden="true" className="size-2 rounded-full bg-current" />
            {label}
        </span>
    )
}