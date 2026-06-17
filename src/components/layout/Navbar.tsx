import { Utensils } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      {/* Glassmorphism Container */}
      <div className="max-w-7xl mx-auto rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg px-6 py-3 flex items-center justify-between">

        {/* Logo Section */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="p-2 bg-emerald-600 rounded-lg">
            <Utensils className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold text-white tracking-wide">
            Visit<span className="text-emerald-300">Nusa</span>
          </span>
        </div>

        {/* Navigation Menu */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-white/90">
          <li>
            <Link href="#beranda" className="relative py-1 group hover:text-emerald-300 transition-colors">
              Beranda
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-emerald-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </li>
          <li>
            <Link href="#kuliner" className="relative py-1 group hover:text-emerald-300 transition-colors">
              Jelajah Kuliner
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-emerald-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </li>
          <li>
            <Link href="#beranda" className="relative py-1 group hover:text-emerald-300 transition-colors">
              Peta Daerah
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-emerald-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </li>
          <li>
            <Link href="#tentang" className="relative py-1 group hover:text-emerald-300 transition-colors">
              Tentang
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-emerald-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </li>
        </ul>

        {/* Action Button */}
        <Link href="#kuliner" className="hidden md:block px-5 py-2 bg-white text-emerald-700 font-semibold rounded-xl hover:bg-emerald-50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 shadow-sm">
          Mulai Petualangan
        </Link>

      </div>
    </nav>
  );
}
