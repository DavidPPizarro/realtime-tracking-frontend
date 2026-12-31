import 'leaflet/dist/leaflet.css'
import { divIcon, type DivIcon } from 'leaflet'
import { Fragment, useEffect } from 'react'
import { Circle, MapContainer, Marker, Polyline, TileLayer, useMap } from 'react-leaflet'
import type { NewCheckpoint } from '@/shared/domain/session.types'

export type MapPoint = NewCheckpoint & { label: number; completed?: boolean }
export type MapCoordinate = Pick<NewCheckpoint, 'latitude' | 'longitude'>

type LeafletMapProps = {
    zoomControl?: boolean
    points?: MapPoint[]
    vehicle?: MapCoordinate
}

const icons = new Map<string, DivIcon>()

function numberedIcon(label: number, completed = false) {
    const key = `${label}-${completed}`
    const cached = icons.get(key)
    if (cached) return cached

    const style = completed ? 'bg-green-700 motion-safe:animate-[pop_0.6s_ease-out]' : 'bg-ink'
    const icon = divIcon({
        className: '',
        html: `<span class="flex size-7 items-center justify-center rounded-full border-2 border-white text-[13px] font-bold text-white shadow-md ${style}">${completed ? '✓' : label}</span>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
    })
    icons.set(key, icon)

    return icon
}

const vehicleIcon = divIcon({
    className: 'vehicle-marker',
    html: '<span class="block size-5 rounded-full border-[3px] border-white bg-blue-700 shadow-[0_0_0_10px_rgba(29,78,216,0.2)]"></span>',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
})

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

export function LeafletMap({ zoomControl = true, points = [], vehicle }: LeafletMapProps) {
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
                    <Marker position={[point.latitude, point.longitude]} icon={numberedIcon(point.label, point.completed)} interactive={false} />
                </Fragment>
            ))}
            {vehicle && <Marker position={[vehicle.latitude, vehicle.longitude]} icon={vehicleIcon} interactive={false} zIndexOffset={1000} />}
            <FitToPoints points={points} />
        </MapContainer>
    )
}