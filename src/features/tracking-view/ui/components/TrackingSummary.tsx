type SummaryItem = { label: string; value: string }; 

export function TrackingSummary({ items }: {items: SummaryItem[]}) {
    return (
        <div className='mt-3 grid grid-cols-3 gap-3'>
            {
                items.map((item) => (
                    <div key={item.label} className='rounded-xl bg-canvas px-3 py-2.5'>
                        <div className='text-xs text-muted'>{item.label}</div>
                        <div className='text-base font-bold'>{item.value}</div>
                    </div>
                ))
            }
        </div>
    )
}