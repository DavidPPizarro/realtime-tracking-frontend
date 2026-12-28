'use client'

import dynamic from 'next/dynamic'

const LeafletMap = dynamic(() => import('./LeafletMap').then((module) => module.LeafletMap), {
    ssr: false,
    loading: () => <div className="h-full w-full bg-slate-200" />,
})

export function MapView({ zoomControl = true }: { zoomControl?: boolean }) {
    return <LeafletMap zoomControl={zoomControl} />
}
