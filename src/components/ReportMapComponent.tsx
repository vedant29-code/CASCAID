"use client";

import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useState } from "react";


export default function ReportMapComponent({ onLocationSelect }: { onLocationSelect: (lat: number, lng: number) => void }) {
  const [position, setPosition] = useState<L.LatLng | null>(null);

  const pinIcon = L.divIcon({
    className: "custom-pin-icon",
    html: `<div class="w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_#D4AF37] relative">
             <div class="absolute inset-0 rounded-full animate-ping border-2 border-primary"></div>
           </div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });

  function LocationMarker() {
    useMapEvents({
      click(e) {
        setPosition(e.latlng);
        onLocationSelect(e.latlng.lat, e.latlng.lng);
      },
    });

    return position === null ? null : (
      <Marker position={position} icon={pinIcon}></Marker>
    );
  }

  return (
    <MapContainer
      center={[25.3176, 82.9739]} // Varanpur
      zoom={13}
      className="w-full h-full rounded-lg"
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      <LocationMarker />
    </MapContainer>
  );
}
