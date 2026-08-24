"use client";

import { Menu, Utensils, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#beranda", label: "Beranda" },
  { href: "#kuliner", label: "Jelajah Kuliner" },
  { href: "#beranda", label: "Peta Daerah" },
  { href: "#tentang", label: "Tentang" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Saat pengguna meninggalkan hero (peta), latar navbar diperkuat supaya
  // teks putih tetap terbaca di atas section yang berwarna terang.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tutup menu mobile saat layar diperlebar ke desktop.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const containerClass = scrolled || open
    ? "bg-emerald-950/85 border-emerald-800/60"
    : "bg-emerald-950/40 border-white/20";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-3 md:px-6 md:py-4">
      {/* Glassmorphism Container */}
      <div
        className={`max-w-7xl mx-auto rounded-2xl backdrop-blur-md border shadow-lg transition-colors duration-300 ${containerClass}`}
      >
        <div className="px-4 md:px-6 py-3 flex items-center justify-between">
          {/* Logo Section */}
          <Link href="#beranda" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <div className="p-2 bg-emerald-600 rounded-lg">
              <Utensils className="text-white w-5 h-5" aria-hidden="true" />
            </div>
            <span className="text-xl font-bold text-white tracking-wide">
              Visit<span className="text-emerald-300">Nusa</span>
            </span>
          </Link>

          {/* Navigation Menu (desktop) */}
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-white/90">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="relative py-1 group hover:text-emerald-300 transition-colors">
                  {link.label}
                  <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-emerald-400 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Action Button (desktop) */}
          <Link
            href="#kuliner"
            className="hidden md:block px-5 py-2 bg-white text-emerald-700 font-semibold rounded-xl hover:bg-emerald-50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
          >
            Mulai Petualangan
          </Link>

          {/* Hamburger (mobile) */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div id="mobile-menu" className="md:hidden border-t border-white/10 px-4 pb-4 pt-2">
            <ul className="flex flex-col gap-1 text-sm font-medium text-white/90">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-3 py-2 rounded-lg hover:bg-white/10 hover:text-emerald-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="#kuliner"
              onClick={() => setOpen(false)}
              className="mt-3 block text-center px-5 py-2 bg-white text-emerald-700 font-semibold rounded-xl hover:bg-emerald-50 transition-colors shadow-sm"
            >
              Mulai Petualangan
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
