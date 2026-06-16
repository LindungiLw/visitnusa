"use client";

import dynamic from "next/dynamic";

// Memuat MapContent secara dinamis dan menonaktifkan SSR
// Ini penting karena leaflet menggunakan objek window yang tidak tersedia di server
const MapWithNoSSR = dynamic(() => import("./MapContent"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen flex items-center justify-center bg-slate-900 text-white">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="font-medium animate-pulse">Memuat Peta Nusantara...</p>
      </div>
    </div>
  ),
});

export default function HeroMap() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-slate-900">
      {/* Gradient Overlay untuk memberikan efek dramatis di bawah Navbar */}
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black/60 to-transparent z-10 pointer-events-none"></div>
      
      <MapWithNoSSR />
      
      {/* Gradient Overlay di bagian bawah jika dibutuhkan */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/60 to-transparent z-10 pointer-events-none"></div>
    </div>
  );
}
