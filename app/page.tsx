import HeroMap from "@/components/HeroMap";
import Navbar from "@/components/Navbar";
import SearchBar from "@/components/SearchBar";

export default function Home() {
  return (
    <main className="relative w-full h-screen bg-slate-900 overflow-hidden font-sans">
      {/* Navigation Bar */}
      <Navbar />

      {/* Floating Search Bar */}
      <SearchBar />

      {/* Hero Map Background */}
      <HeroMap />
    </main>
  );
}
