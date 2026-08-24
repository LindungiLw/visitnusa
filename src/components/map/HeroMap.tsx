"use client";

import dynamic from "next/dynamic";
import type { Culinary } from "@/types/culinary";

// Memuat MapContent secara dinamis dan menonaktifkan SSR
// Ini penting karena leaflet menggunakan objek window yang tidak tersedia di server
const MapWithNoSSR = dynamic(() => import("./MapContent"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-emerald-50 text-emerald-900">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="font-medium animate-pulse">Memuat Peta Nusantara...</p>
      </div>
    </div>
  ),
});

interface HeroMapProps {
  items: Culinary[];
  /** true saat pengguna sedang mencari; peta akan menyorot hasil. */
  isFiltering?: boolean;
  onSelect?: (item: Culinary) => void;
}

export default function HeroMap({ items, isFiltering = false, onSelect }: HeroMapProps) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-emerald-50">
      {/* Gradient Overlay untuk memberikan efek dramatis di bawah Navbar */}
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-emerald-950/70 to-transparent z-10 pointer-events-none"></div>

      <MapWithNoSSR items={items} isFiltering={isFiltering} onSelect={onSelect} />

      {/* Petunjuk untuk perangkat sentuh: geser satu jari = gulir halaman */}
      <p className="pointer-coarse:block hidden absolute bottom-6 left-1/2 -translate-x-1/2 z-20 px-3 py-1.5 rounded-full bg-emerald-950/70 text-emerald-50 text-xs font-medium whitespace-nowrap pointer-events-none">
        Gunakan dua jari untuk menggeser peta
      </p>

      {/* Gradient Overlay di bagian bawah */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-emerald-950/70 to-transparent z-10 pointer-events-none"></div>
    </div>
  );
}
