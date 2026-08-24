import Image from "next/image";
import type { Culinary } from "@/types/culinary";

interface CulinaryCardProps {
  item: Culinary;
  /** Dipanggil saat pengguna menekan "Lihat di Peta". */
  onShowOnMap?: (item: Culinary) => void;
}

export default function CulinaryCard({ item, onShowOnMap }: CulinaryCardProps) {
  return (
    <article className="bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      <div className="h-48 relative overflow-hidden bg-emerald-100">
        {/*
          Gambar berasal dari host eksternal (Wikimedia Commons) dan ditampilkan
          apa adanya (unoptimized) supaya tidak bergantung pada Image Optimizer Next.
          Konsekuensinya Next tidak membuat srcset; thumbnail yang sama dipakai di
          semua ukuran layar (Wikimedia hanya melayani ukuran thumbnail tertentu).
        */}
        <Image
          src={item.image_url}
          alt={item.name}
          fill
          unoptimized
          className="object-cover hover:scale-105 transition-transform duration-500"
        />
        <a
          href={item.image_source}
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/60 text-white text-xs hover:bg-black/75 transition-colors"
        >
          Foto: Wikimedia Commons
        </a>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-3 mb-4">
          <div>
            <h3 className="font-bold text-lg text-emerald-950">{item.name}</h3>
            <p className="text-emerald-700 text-sm font-medium">{item.origin}</p>
          </div>
          <span className="shrink-0 bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded-md font-medium">
            Khas
          </span>
        </div>
        <p className="text-emerald-700 text-sm mb-4 line-clamp-3 flex-1">{item.description}</p>
        <button
          type="button"
          onClick={() => onShowOnMap?.(item)}
          className="self-start text-emerald-700 font-medium text-sm hover:text-emerald-800 transition-colors"
        >
          Lihat di Peta &rarr;
        </button>
      </div>
    </article>
  );
}
