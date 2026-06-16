"use client";

import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import culinaryData from "../data/culinary.json";
import { MapPin } from "lucide-react";
// imports react hooks removed

// Fixing default Leaflet marker icon issue in Next.js
const customIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export default function MapContent() {
  return (
    <MapContainer 
      center={[-2.5489, 118.0149]} // Center of Indonesia
      zoom={5} 
      scrollWheelZoom={false} 
      zoomControl={false}
      className="w-full h-full z-0"
    >
      {/* Custom Dark/Modern Map Tiles from CartoDB */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}.png"
      />
      
      {/* Position Zoom Control to bottom right to not overlap with SearchBar */}
      <ZoomControl position="bottomright" />

      {/* Render culinary markers */}
      {culinaryData.map((item) => (
        <Marker 
          key={item.id} 
          position={[item.coordinates[0], item.coordinates[1]]} 
          icon={customIcon}
        >
          <Popup className="custom-popup" closeButton={false}>
            {/* Glassmorphism Popup Content */}
            <div className="w-64 bg-white/80 backdrop-blur-md rounded-xl overflow-hidden shadow-xl border border-white/40">
              <div className="h-32 w-full relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={item.image_url} 
                  alt={item.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-md">
                  {item.origin}
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-1 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  {item.name}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-3 mb-4 leading-relaxed">
                  {item.description}
                </p>
                <button className="w-full py-2 bg-slate-900 text-white text-sm font-semibold rounded-lg hover:bg-orange-500 transition-colors">
                  Lihat Detail
                </button>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
