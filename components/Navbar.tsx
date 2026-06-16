import { Utensils } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      {/* Glassmorphism Container */}
      <div className="max-w-7xl mx-auto rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg px-6 py-3 flex items-center justify-between">

        {/* Logo Section */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="p-2 bg-orange-500 rounded-lg">
            <Utensils className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold text-white tracking-wide">
            Visit<span className="text-orange-400">Nusa</span>
          </span>
        </div>

        {/* Navigation Menu */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-white/90">
          <li className="hover:text-orange-400 transition-colors cursor-pointer">Beranda</li>
          <li className="hover:text-orange-400 transition-colors cursor-pointer">Jelajah Kuliner</li>
          <li className="hover:text-orange-400 transition-colors cursor-pointer">Peta Daerah</li>
          <li className="hover:text-orange-400 transition-colors cursor-pointer">Tentang</li>
        </ul>

        {/* Action Button */}
        <button className="hidden md:block px-5 py-2 bg-white text-orange-600 font-semibold rounded-xl hover:bg-orange-50 transition-colors shadow-sm">
          Mulai Petualangan
        </button>

      </div>
    </nav>
  );
}
