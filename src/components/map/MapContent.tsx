"use client";

import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, ZoomControl, useMap } from "react-leaflet";
import L from "leaflet";
// CSS Leaflet di-import sekali di app/globals.css (dalam @layer components).
import { MapPin } from "lucide-react";
import type { Culinary } from "@/types/culinary";

/** Titik tengah & zoom awal: menampilkan seluruh kepulauan Indonesia. */
const INDONESIA_CENTER: L.LatLngExpression = [-2.5489, 118.0149];
const DEFAULT_ZOOM = 5;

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

// Ikon dibuat sekali per provinsi dan dipakai ulang, supaya tidak membuat
// DOM baru untuk setiap marker di setiap render (mis. saat mengetik di pencarian).
const iconCache = new Map<string, L.DivIcon>();

// Create dynamic HTML icon: Boy and Girl in Traditional Clothes
const createCustomIcon = (provinceName: string) => {
  const cached = iconCache.get(provinceName);
  if (cached) return cached;

  const colors = getProvinceColors(provinceName);

  const icon = L.divIcon({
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
    popupAnchor: [0, -48],
  });

  iconCache.set(provinceName, icon);
  return icon;
};

/**
 * Area di bagian atas peta yang tertutup navbar + search bar + pil hasil.
 * Dipakai untuk padding flyToBounds dan autoPan popup supaya marker/popup
 * tidak mendarat di bawah overlay tersebut.
 */
const OVERLAY_TOP_PX = 240;
/** Tinggi gradien bawah (h-20 di HeroMap) + sedikit ruang. */
const OVERLAY_BOTTOM_PX = 88;

/** Padding atas yang menyesuaikan layar pendek (mis. HP landscape). */
const topPaddingFor = (containerHeight: number) =>
  Math.min(OVERLAY_TOP_PX, Math.round(containerHeight * 0.35));

/**
 * Menggerakkan peta mengikuti hasil pencarian: zoom ke hasil saat mencari,
 * kembali ke tampilan seluruh Indonesia saat pencarian dikosongkan.
 */
function FitToResults({ items, isFiltering }: { items: Culinary[]; isFiltering: boolean }) {
  const map = useMap();
  // Kunci kumpulan hasil yang terakhir "diterbangi"; null = tampilan default.
  const lastKey = useRef<string | null>(null);

  useEffect(() => {
    const key = isFiltering && items.length > 0 ? items.map((i) => i.id).join(",") : null;
    if (key === lastKey.current) return; // hasil sama (mis. "rend" -> "renda"): jangan ulangi animasi
    lastKey.current = key;

    // Popup yang terbuka jangan ikut "terbang" lalu tertutup overlay.
    map.closePopup();

    if (key) {
      const bounds = L.latLngBounds(items.map((item) => item.coordinates));
      const top = topPaddingFor(map.getSize().y);
      // Ikon marker digambar 48px di atas titik koordinatnya.
      map.flyToBounds(bounds, {
        paddingTopLeft: [40, top + 48],
        paddingBottomRight: [40, OVERLAY_BOTTOM_PX],
        maxZoom: 8,
        duration: 0.8,
      });
    } else {
      map.flyTo(INDONESIA_CENTER, DEFAULT_ZOOM, { duration: 0.8 });
    }
  }, [map, items, isFiltering]);

  return null;
}

interface MapContentProps {
  items: Culinary[];
  isFiltering?: boolean;
  /** Dipanggil saat pengguna menekan "Lihat Detail" di popup marker. */
  onSelect?: (item: Culinary) => void;
}

export default function MapContent({ items, isFiltering = false, onSelect }: MapContentProps) {
  // Komponen ini hanya dimuat di browser (dynamic ssr:false), jadi `window` aman.
  // Di perangkat dengan penunjuk utama "kasar" (jari), geser satu jari dibiarkan
  // untuk menggulir halaman karena peta memenuhi satu layar penuh; peta tetap bisa
  // digeser dengan dua jari. Sinyal ini sama dengan varian `pointer-coarse:` yang
  // menampilkan petunjuk di HeroMap, sehingga keduanya selalu konsisten.
  const isTouchDevice =
    typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
  const viewportHeight = typeof window !== "undefined" ? window.innerHeight : 800;
  const popupTopPadding = topPaddingFor(viewportHeight);
  // Batasi tinggi popup di layar pendek supaya tombol "Lihat Detail" tetap terjangkau
  // (Leaflet membuat isi popup bisa di-scroll bila melebihi maxHeight).
  const popupMaxHeight = Math.max(
    220,
    viewportHeight - popupTopPadding - OVERLAY_BOTTOM_PX - 40,
  );

  return (
    <MapContainer
      center={INDONESIA_CENTER}
      zoom={DEFAULT_ZOOM}
      minZoom={4}
      scrollWheelZoom={false}
      dragging={!isTouchDevice}
      touchZoom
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

      <FitToResults items={items} isFiltering={isFiltering} />

      {/* Render culinary markers */}
      {items.map((item) => (
        <Marker
          key={item.id}
          position={item.coordinates}
          icon={createCustomIcon(item.origin)}
        >
          <Popup
            className="custom-popup"
            closeButton={false}
            // Navbar + search bar menutupi bagian atas peta; gradien bawah menutupi
            // bagian bawah. Beri ruang supaya popup digeser ke area yang terlihat.
            autoPanPaddingTopLeft={[24, popupTopPadding]}
            autoPanPaddingBottomRight={[24, OVERLAY_BOTTOM_PX]}
            maxHeight={popupMaxHeight}
          >
            {/* Glassmorphism Popup Content */}
            <div className="w-64 bg-white/80 backdrop-blur-md rounded-xl overflow-hidden shadow-xl border border-white/40">
              <div className="h-32 w-full relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image_url}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 bg-emerald-700 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                  {item.origin}
                </div>
                <a
                  href={item.image_source}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute bottom-1 right-1 px-2 py-1 rounded bg-black/60 text-white text-xs hover:bg-black/75 transition-colors"
                >
                  Foto: Wikimedia
                </a>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-1 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  {item.name}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-3 mb-4 leading-relaxed">
                  {item.description}
                </p>
                <button
                  type="button"
                  onClick={() => onSelect?.(item)}
                  className="w-full py-2 bg-emerald-900 text-white text-sm font-semibold rounded-lg hover:bg-emerald-600 transition-colors shadow-sm"
                >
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
