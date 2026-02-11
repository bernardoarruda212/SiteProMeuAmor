"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapLocation } from "@/types";

const customIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface MapClientOnlyProps {
  center: [number, number];
  zoom: number;
  locations: MapLocation[];
}

export default function MapClientOnly({
  center,
  zoom,
  locations,
}: MapClientOnlyProps) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      className="h-[350px] md:h-[450px] w-full rounded-2xl z-0"
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {locations.map((loc, i) => (
        <Marker key={i} position={[loc.lat, loc.lng]} icon={customIcon}>
          <Popup>
            <div className="text-center p-1">
              <span className="text-lg">{loc.emoji}</span>
              <p className="font-bold text-sm mt-1">{loc.title}</p>
              <p className="text-xs text-gray-600">{loc.description}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
