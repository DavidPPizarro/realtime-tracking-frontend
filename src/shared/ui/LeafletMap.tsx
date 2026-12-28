import 'leaflet/dist/leaflet.css'
import { MapContainer, TileLayer } from "react-leaflet";

export function LeafletMap ({ zoomControl = true }: { zoomControl?: boolean }){
    return (
        <MapContainer center={[10, 10]} zoom={15} zoomControl={zoomControl} className="h-full w-full">
            <TileLayer
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
            />
        </MapContainer>
    )
}