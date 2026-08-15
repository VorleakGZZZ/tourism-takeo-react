import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Link } from "react-router-dom";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";


const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});
L.Marker.prototype.options.icon = defaultIcon;

const TAKEO_CENTER = { lat: 10.99, lng: 104.85 };

export default function AttractionsMap({ places, height = "400px" }) {
  return (
    <div style={{ height }} className="rounded-2xl overflow-hidden border-2 border-[#06733c]">
      <MapContainer center={TAKEO_CENTER} zoom={10} scrollWheelZoom={false} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {places.map(
          (place) =>
            place.coordinates && (
              <Marker key={place.id} position={[place.coordinates.lat, place.coordinates.lng]}>
                <Popup>
                  <div className="text-center space-y-1">
                    <img
                      src={place.image}
                      alt={place.name}
                      className="w-32 h-20 object-cover rounded mx-auto"
                    />
                    <p className="font-bold">{place.name}</p>
                    <Link to={`/tourism/${place.id}`} className="text-green-700 underline text-sm">
                      មើលព័ត៌មានលម្អិត
                    </Link>
                  </div>
                </Popup>
              </Marker>
            )
        )}
      </MapContainer>
    </div>
  );
}
