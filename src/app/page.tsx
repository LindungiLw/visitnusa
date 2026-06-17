import HeroMap from "@/components/map/HeroMap";
import Navbar from "@/components/layout/Navbar";
import SearchBar from "@/components/layout/SearchBar";
import culinaryData from "@/data/culinary.json";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-emerald-50 font-sans">
      {/* Navigation Bar */}
      <Navbar />

      {/* Hero Section */}
      <section id="beranda" className="relative w-full h-screen">
        {/* Floating Search Bar */}
        <SearchBar />

        {/* Hero Map Background */}
        <HeroMap />
      </section>

      {/* Content Section (Placeholder) */}
      <section id="kuliner" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-emerald-950 mb-8 text-center">Jelajahi Rasa Nusantara</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {culinaryData.slice(0, 6).map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden hover:shadow-md transition-shadow">
              <div className="h-48 relative overflow-hidden">
                <img src={item.image_url} alt={item.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-emerald-950">{item.name}</h3>
                    <p className="text-emerald-600 text-sm font-medium">{item.origin}</p>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded-md font-medium">Khas</span>
                </div>
                <p className="text-emerald-700 text-sm mb-4 line-clamp-2">
                  {item.description}
                </p>
                <button className="text-emerald-600 font-medium text-sm hover:text-emerald-700 transition-colors">
                  Lihat Detail &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tentang Section */}
      <section id="tentang" className="bg-emerald-900 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-emerald-50">Tentang VisitNusa</h2>
          <p className="text-emerald-100/90 leading-relaxed text-lg mb-8">
            VisitNusa adalah platform interaktif untuk menjelajahi kekayaan kuliner dan budaya di seluruh pelosok nusantara.
            Melalui peta interaktif, kami berharap dapat membantu wisatawan lokal maupun mancanegara menemukan cita rasa autentik dari setiap daerah di Indonesia.
          </p>
        </div>
      </section>
    </main>
  );
}
