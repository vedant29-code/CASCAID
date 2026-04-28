"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";



export default function MapComponent({ onMarkerClick }: { onMarkerClick: (zoneId: string) => void }) {
  const [zones, setZones] = useState<any[]>([]);

  // Create custom icons
  const createPulsingIcon = (color: string) => {
    return L.divIcon({
      className: "custom-pulsing-icon",
      html: `<div style="background-color: ${color};" class="w-4 h-4 rounded-full shadow-[0_0_10px_${color}] relative">
               <div style="border-color: ${color};" class="absolute inset-0 rounded-full animate-ping border-2"></div>
             </div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });
  };

  const createStaticIcon = (color: string) => {
    return L.divIcon({
      className: "custom-static-icon",
      html: `<div style="background-color: ${color};" class="w-3 h-3 rounded-full border border-black shadow-[0_0_5px_${color}]"></div>`,
      iconSize: [12, 12],
      iconAnchor: [6, 6],
    });
  };

  const createDashedIcon = (color: string) => {
    return L.divIcon({
      className: "custom-dashed-icon",
      html: `<div style="border-color: ${color};" class="w-6 h-6 rounded-full border border-dashed flex items-center justify-center">
               <div style="background-color: ${color}; opacity: 0.5;" class="w-1.5 h-1.5 rounded-full"></div>
             </div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    });
  };

  const ICONS = {
    activeCascade: createPulsingIcon("#EF4444"),
    highRisk: createStaticIcon("#F59E0B"),
    stable: createStaticIcon("#10B981"),
    deadZone: createDashedIcon("#6B7280"),
  };

  useEffect(() => {
    // Fetch zones and their highest severity to determine marker type
    fetch('/api/zones')
      .then(res => res.json())
      .then(data => setZones(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="w-full h-full relative z-0">
      <MapContainer
        center={[25.3176, 82.9739]} // Varanpur center
        zoom={13}
        scrollWheelZoom={true}
        className="w-full h-full"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        {zones.map((zone) => {
          let icon = ICONS.stable;
          if (zone.deadZone) icon = ICONS.deadZone;
          else if (zone.hasActiveCascade) icon = ICONS.activeCascade;
          else if (zone.maxSeverity > 60) icon = ICONS.highRisk;

          return (
            <Marker
              key={zone.id}
              position={[zone.lat, zone.lng]}
              icon={icon}
              eventHandlers={{
                click: () => onMarkerClick(zone.id),
              }}
            >
              <Popup className="custom-popup">
                <div className="bg-surface text-text p-2 rounded">
                  <h4 className="font-bold font-sans">{zone.name}</h4>
                  {zone.deadZone ? (
                    <p className="text-xs text-muted">Dead Zone (No recent data)</p>
                  ) : (
                    <p className="text-xs">Needs: {zone._count?.needs || 0}</p>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
