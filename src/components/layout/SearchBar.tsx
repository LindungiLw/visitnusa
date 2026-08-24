"use client";

import { Search, X } from "lucide-react";
import type { RefObject } from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  /** Jumlah hasil yang cocok; ditampilkan saat ada kata kunci. */
  resultCount?: number;
  /** Ref ke <input>, dipakai induk untuk mengembalikan fokus. */
  inputRef?: RefObject<HTMLInputElement | null>;
}

export default function SearchBar({ value, onChange, resultCount, inputRef }: SearchBarProps) {
  const hasQuery = value.trim().length > 0;

  return (
    <div className="absolute top-24 md:top-32 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-lg">
      <div className="relative group">
        {/* Glassmorphism effect for search bar */}
        <div className="absolute inset-0 bg-white/80 backdrop-blur-md rounded-2xl border border-white shadow-lg transition-all group-hover:bg-white/95 group-focus-within:bg-white/95 group-focus-within:ring-2 group-focus-within:ring-emerald-500 group-focus-within:border-emerald-400"></div>

        <div className="relative flex items-center px-5 py-3">
          <Search className="w-5 h-5 text-emerald-700 mr-3 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Cari nama kuliner atau daerah..."
            aria-label="Cari kuliner atau daerah"
            autoComplete="off"
            className="w-full bg-transparent border-none outline-hidden text-emerald-950 placeholder:text-emerald-800 font-medium [&::-webkit-search-cancel-button]:hidden"
          />
          {hasQuery && (
            <button
              type="button"
              onClick={() => {
                onChange("");
                inputRef?.current?.focus();
              }}
              aria-label="Hapus pencarian"
              className="ml-2 p-1 rounded-full text-emerald-700/70 hover:text-emerald-900 hover:bg-emerald-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Live region selalu ter-mount supaya screen reader mengumumkan perubahan. */}
      {typeof resultCount === "number" && (
        <p
          role="status"
          className={
            hasQuery
              ? "mt-3 mx-auto w-fit px-3 py-1 rounded-full bg-emerald-950/70 text-emerald-50 text-xs font-medium shadow"
              : "sr-only"
          }
        >
          {hasQuery
            ? resultCount > 0
              ? `${resultCount} kuliner ditemukan`
              : "Tidak ada kuliner yang cocok"
            : ""}
        </p>
      )}
    </div>
  );
}
