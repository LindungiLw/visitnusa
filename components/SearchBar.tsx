import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="absolute top-32 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-lg">
      <div className="relative group">
        {/* Glassmorphism effect for search bar */}
        <div className="absolute inset-0 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] transition-all group-hover:bg-white/30"></div>
        
        <div className="relative flex items-center px-5 py-3">
          <Search className="w-5 h-5 text-white/80 mr-3" />
          <input 
            type="text" 
            placeholder="Cari nama kuliner atau daerah..." 
            className="w-full bg-transparent border-none outline-none text-white placeholder:text-white/70 font-medium"
          />
        </div>
      </div>
    </div>
  );
}
