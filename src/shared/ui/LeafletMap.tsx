import 'leaflet/dist/leaflet.css'
import { divIcon } from 'leaflet'
import { Fragment, useEffect } from 'react'
import { Circle, MapContainer, Marker, Polyline, TileLayer, useMap } from 'react-leaflet'
import type { NewCheckpoint } from '@/shared/domain/session.types'

export type MapPoint = NewCheckpoint & { label: number }

type LeafletMapProps = {
    zoomControl?: boolean
    points?: MapPoint[]
}

function numberedIcon(label: number) {
    return divIcon({
        className: '',
        html: `<span class="flex size-7 items-center justify-center rounded-full border-2 border-white bg-ink text-[13px] font-bold text-white shadow-md">${label}</span>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
    })
}

function FitToPoints({ points }: { points: MapPoint[] }) {
    const map = useMap()
    const key = points.map((point) => `${point.latitude},${point.longitude}`).join(';')

    useEffect(() => {
        if (!key) return
        const positions = key.split(';').map((pair) => pair.split(',').map(Number) as [number, number])
        map.fitBounds(positions, { padding: [40, 40], maxZoom: 16 })
    }, [map, key])

    return null
}

export function LeafletMap({ zoomControl = true, points = [] }: LeafletMapProps) {
    return (
        <MapContainer center={[10, 10]} zoom={15} zoomControl={zoomControl} className="h-full w-full">
            <TileLayer
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
            />
            <Polyline positions={points.map((point) => [point.latitude, point.longitude])} pathOptions={{ color: '#1D4ED8', dashArray: '6 6' }} />
            {points.map((point) => (
                <Fragment key={point.label}>
                    <Circle center={[point.latitude, point.longitude]} radius={point.radiusMeters} pathOptions={{ color: '#1D4ED8' }} />
                    <Marker position={[point.latitude, point.longitude]} icon={numberedIcon(point.label)} interactive={false} />
                </Fragment>
            ))}
            <FitToPoints points={points} />
        </MapContainer>
    )
}