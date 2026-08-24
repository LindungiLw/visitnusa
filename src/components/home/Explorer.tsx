"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import HeroMap from "@/components/map/HeroMap";
import SearchBar from "@/components/layout/SearchBar";
import CulinaryCard from "@/components/home/CulinaryCard";
import type { Culinary } from "@/types/culinary";

/** Jumlah kartu yang ditampilkan sebelum pengguna menekan "Tampilkan semua". */
const PREVIEW_COUNT = 6;

interface ExplorerProps {
  items: Culinary[];
}

/** Normalisasi teks pencarian: huruf kecil, tanpa diakritik, spasi dirapikan. */
const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

/**
 * Bagian interaktif beranda: search bar + peta hero + daftar kuliner.
 * Satu state pencarian dipakai bersama oleh peta (marker) dan daftar (kartu).
 */
export default function Explorer({ items }: ExplorerProps) {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listHeadingRef = useRef<HTMLHeadingElement>(null);

  const isFiltering = normalize(query).length > 0;

  const filtered = useMemo(() => {
    const q = normalize(query);
    if (!q) return items;
    return items.filter(
      (item) => normalize(item.name).includes(q) || normalize(item.origin).includes(q),
    );
  }, [items, query]);

  // Saat mencari, tampilkan semua hasil; saat tidak, batasi ke pratinjau.
  const visible = isFiltering || showAll ? filtered : filtered.slice(0, PREVIEW_COUNT);
  const hiddenCount = filtered.length - visible.length;

  // "Lihat Detail" di popup peta -> fokuskan daftar ke item tersebut.
  // Fokus keyboard ikut dipindahkan supaya tidak tertinggal di elemen yang sudah
  // tidak terlihat (popup tertutup / di luar layar).
  const handleSelectFromMap = useCallback((item: Culinary) => {
    setQuery(item.name);
    scrollToSection("kuliner");
    listHeadingRef.current?.focus({ preventScroll: true });
  }, []);

  // "Lihat di Peta" di kartu -> fokuskan peta ke item tersebut.
  const handleShowOnMap = useCallback((item: Culinary) => {
    setQuery(item.name);
    scrollToSection("beranda");
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      {/* Hero Section */}
      {/* h-svh (bukan dvh) supaya tinggi hero tidak berubah saat bilah alamat
          browser HP menyusut/muncul ketika menggulir. */}
      <section id="beranda" aria-labelledby="hero-title" className="relative w-full h-svh">
        <h1 id="hero-title" className="sr-only">
          VisitNusa — Peta Kuliner Nusantara
        </h1>
        <SearchBar
          value={query}
          onChange={setQuery}
          resultCount={filtered.length}
          inputRef={inputRef}
        />
        <HeroMap items={filtered} isFiltering={isFiltering} onSelect={handleSelectFromMap} />
      </section>

      {/* Content Section */}
      <section id="kuliner" className="py-20 px-6 max-w-7xl mx-auto scroll-mt-24">
        <h2
          ref={listHeadingRef}
          tabIndex={-1}
          className="text-3xl font-bold text-emerald-950 mb-3 text-center outline-hidden"
        >
          Jelajahi Rasa Nusantara
        </h2>
        <p className="text-emerald-700 text-center mb-10">
          {isFiltering
            ? `${filtered.length} hasil untuk "${query.trim()}"`
            : `${items.length} kuliner khas dari ${items.length} provinsi di Indonesia`}
        </p>

        {visible.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visible.map((item) => (
              <CulinaryCard key={item.id} item={item} onShowOnMap={handleShowOnMap} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-emerald-200">
            <p className="text-emerald-900 font-semibold mb-2">Tidak ada kuliner yang cocok.</p>
            <p className="text-emerald-700 text-sm mb-6">
              Coba kata kunci lain, misalnya &ldquo;rendang&rdquo;, &ldquo;sagu&rdquo;, atau nama provinsi.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="px-5 py-2 bg-emerald-700 text-white text-sm font-semibold rounded-xl hover:bg-emerald-800 transition-colors"
            >
              Hapus pencarian
            </button>
          </div>
        )}

        {!isFiltering && filtered.length > PREVIEW_COUNT && (
          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="px-6 py-2.5 bg-white border border-emerald-200 text-emerald-800 font-semibold rounded-xl hover:bg-emerald-100 transition-colors shadow-sm"
            >
              {showAll ? "Tampilkan lebih sedikit" : `Tampilkan semua (${hiddenCount} lagi)`}
            </button>
          </div>
        )}
      </section>
    </>
  );
}
