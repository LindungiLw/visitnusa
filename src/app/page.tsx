import Navbar from "@/components/layout/Navbar";
import Explorer from "@/components/home/Explorer";
import culinaryData from "@/data/culinary.json";
import type { Culinary } from "@/types/culinary";

// JSON diimpor sebagai number[]; data sudah divalidasi berbentuk [lat, lng].
const culinary = culinaryData as Culinary[];

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-emerald-50 font-sans">
      {/* Navigation Bar */}
      <Navbar />

      {/* Hero (peta + pencarian) dan daftar kuliner */}
      <Explorer items={culinary} />

      {/* Tentang Section */}
      <section id="tentang" className="bg-emerald-900 text-white py-20 px-6 scroll-mt-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-emerald-50">Tentang VisitNusa</h2>
          <p className="text-emerald-100/90 leading-relaxed text-lg mb-8">
            VisitNusa adalah platform interaktif untuk menjelajahi kekayaan kuliner dan budaya di seluruh pelosok nusantara.
            Melalui peta interaktif, kami berharap dapat membantu wisatawan lokal maupun mancanegara menemukan cita rasa autentik dari setiap daerah di Indonesia.
          </p>
        </div>
      </section>

      <footer className="bg-emerald-950 text-emerald-200/80 text-sm text-center py-6 px-6">
        <p>
          &copy; 2026 VisitNusa. Peta oleh{" "}
          <a href="https://www.openstreetmap.org/copyright" className="underline hover:text-white" target="_blank" rel="noreferrer">
            OpenStreetMap
          </a>{" "}
          &amp;{" "}
          <a href="https://carto.com/attributions" className="underline hover:text-white" target="_blank" rel="noreferrer">
            CARTO
          </a>
          .
        </p>
      </footer>
    </main>
  );
}
