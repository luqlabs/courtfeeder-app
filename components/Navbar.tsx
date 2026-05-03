"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    // Sync state with current window hash on mount and when hash changes
    const handleHashChange = () => {
      setActiveHash(window.location.hash);
    };
    
    // Initial check
    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Determine which tab is active
  // If not on homepage, none are "active" in the pill sense, except maybe Beranda if you want
  const isHomeActive = pathname === "/" && activeHash !== "#pricing";
  const isPricingActive = pathname === "/" && activeHash === "#pricing";

  const handleLinkClick = (hash: string) => {
    setActiveHash(hash);
  };

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50 flex items-center justify-between px-2 py-2 glass-card rounded-full shadow-lg border border-slate-200">
      {/* Brand */}
      <Link href="/" onClick={() => handleLinkClick("")} className="flex items-center gap-2 pl-4">
        <div className="w-8 h-8 bg-slate-900 text-tennis-green rounded-full flex items-center justify-center font-black text-sm">
          CF
        </div>
        <span className="font-bold text-slate-900 tracking-tight text-lg">CourtFeeder</span>
      </Link>

      {/* Nav Links - Desktop */}
      <div className="hidden md:flex items-center bg-slate-100 rounded-full p-1 border border-slate-200 relative">
        <Link 
          href="/" 
          onClick={() => handleLinkClick("")}
          className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
            isHomeActive 
              ? "text-slate-900 bg-white shadow-sm" 
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          Beranda
        </Link>
        <Link 
          href="/#pricing" 
          onClick={() => handleLinkClick("#pricing")}
          className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
            isPricingActive 
              ? "text-slate-900 bg-white shadow-sm" 
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          Paket & Harga
        </Link>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pr-2">
        <Link href="/ticket" className="hidden md:flex text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors px-3">
          Tiket Saya
        </Link>
        <Link href="/booking" className="pill-btn pill-btn-dark py-2 px-5 text-sm">
          Booking Mesin
        </Link>
      </div>
    </nav>
  );
}
