import 'leaflet/dist/leaflet.css'
import { MapContainer, TileLayer } from "react-leaflet";

export function MapView (){
    return (
        <MapContainer center={[10, 10]} zoom={15} className="h-full w-full">
            <TileLayer
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
            />
        </MapContainer>
    )
}