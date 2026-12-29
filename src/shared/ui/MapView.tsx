'use client'

import dynamic from 'next/dynamic'
import type { MapPoint } from './LeafletMap';

const LeafletMap = dynamic(() => import('./LeafletMap').then((module) => module.LeafletMap), {
    ssr: false,
    loading: () => <div className="h-full w-full bg-slate-200" />,
})

export function MapView({ zoomControl = true, points }: { zoomControl?: boolean; points?: MapPoint[] }) {
    return <LeafletMap zoomControl={zoomControl} points={points} />
}
