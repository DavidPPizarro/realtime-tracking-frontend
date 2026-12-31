'use client'

import dynamic from 'next/dynamic'
import type { MapCoordinate, MapPoint } from './LeafletMap'

const LeafletMap = dynamic(() => import('./LeafletMap').then((module) => module.LeafletMap), {
    ssr: false,
    loading: () => <div className="h-full w-full bg-slate-200" />,
})

type MapViewProps = {
    zoomControl?: boolean
    points?: MapPoint[]
    vehicle?: MapCoordinate
}

export function MapView({ zoomControl = true, points, vehicle }: MapViewProps) {
    return <LeafletMap zoomControl={zoomControl} points={points} vehicle={vehicle} />
}
