"use client";

import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import culinaryData from "@/data/culinary.json";
import { MapPin } from "lucide-react";
// imports react hooks removed

// Helper to generate dynamic colors for the traditional clothes based on province name
const getProvinceColors = (name: string) => {
  const palettes = [
    { boy: "#059669", girl: "#10B981", accent: "#FCD34D" }, // Emerald (Sumatera/Melayu)
    { boy: "#DC2626", girl: "#EF4444", accent: "#F59E0B" }, // Red (Minang/Bali)
    { boy: "#2563EB", girl: "#3B82F6", accent: "#FCD34D" }, // Blue (Jawa)
    { boy: "#7C3AED", girl: "#8B5CF6", accent: "#F59E0B" }, // Purple (Sulawesi/Maluku)
    { boy: "#B45309", girl: "#D97706", accent: "#FEF3C7" }, // Brown/Gold (Kalimantan)
    { boy: "#BE185D", girl: "#EC4899", accent: "#FBCFE8" }, // Pink
  ];
  const hash = name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return palettes[hash % palettes.length];
};

// Create dynamic HTML icon: Boy and Girl in Traditional Clothes
const createCustomIcon = (provinceName: string) => {
  const colors = getProvinceColors(provinceName);
  
  return L.divIcon({
    className: "bg-transparent border-none",
    html: `
      <div class="relative group cursor-pointer flex flex-col items-center drop-shadow-md">
        <!-- Transparent SVG: Pasangan Cowok & Cewek Pakaian Adat -->
        <svg width="48" height="48" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="drop-shadow-lg group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300">
          <!-- COWOK -->
          <!-- Baju -->
          <path d="M12 50 L16 28 C16 22, 28 22, 28 28 L32 50 Z" fill="${colors.boy}" />
          <!-- Wajah & Leher -->
          <circle cx="22" cy="18" r="6" fill="#FDE68A" />
          <!-- Topi Adat (Destar/Blangkon/Kopiah) -->
          <path d="M 14 15 Q 22 4 30 15 Z" fill="${colors.accent}" />
          <!-- Sabuk Emas -->
          <rect x="14" y="36" width="16" height="4" fill="#F59E0B" />

          <!-- CEWEK -->
          <!-- Baju (Kebaya/Baju Kurung) -->
          <path d="M32 50 L36 28 C36 22, 48 22, 48 28 L52 50 Z" fill="${colors.girl}" />
          <!-- Wajah -->
          <circle cx="42" cy="18" r="6" fill="#FDE68A" />
          <!-- Sanggul / Rambut -->
          <circle cx="49" cy="16" r="4" fill="#1F2937" />
          <!-- Mahkota / Hiasan Kepala -->
          <path d="M 38 12 Q 42 6 46 12 Z" fill="${colors.accent}" />
          <!-- Sabuk / Selendang -->
          <path d="M 34 36 L 50 36 L 48 40 L 36 40 Z" fill="#F59E0B" />
        </svg>
        
        <span class="absolute top-12 mt-2 px-3 py-1.5 bg-white/95 backdrop-blur-sm text-emerald-950 text-xs font-bold rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none z-20 border border-emerald-100">
          ${provinceName}
        </span>
      </div>
    `,
    iconSize: [48, 56],
    iconAnchor: [24, 48],
    popupAnchor: [0, -48]
  });
};

export default function MapContent() {
  return (
    <MapContainer 
      center={[-2.5489, 118.0149]} // Center of Indonesia
      zoom={5} 
      scrollWheelZoom={false} 
      zoomControl={false}
      className="w-full h-full z-0"
    >
      {/* Custom Lighter/Greener Map Tiles from CartoDB */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      
      {/* Position Zoom Control to bottom right to not overlap with SearchBar */}
      <ZoomControl position="bottomright" />

      {/* Render culinary markers */}
      {culinaryData.map((item) => (
        <Marker 
          key={item.id} 
          position={[item.coordinates[0], item.coordinates[1]]} 
          icon={createCustomIcon(item.origin)}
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
                <div className="absolute top-2 right-2 bg-emerald-600 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                  {item.origin}
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-1 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  {item.name}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-3 mb-4 leading-relaxed">
                  {item.description}
                </p>
                <button className="w-full py-2 bg-emerald-900 text-white text-sm font-semibold rounded-lg hover:bg-emerald-600 transition-colors shadow-sm">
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
