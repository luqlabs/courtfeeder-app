"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState("");

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
  const isHomeActive = pathname === "/" && activeHash !== "#pricing";
  const isPricingActive = pathname === "/" && activeHash === "#pricing";

  const handleLinkClick = (hash: string) => {
    setActiveHash(hash);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50 flex items-center justify-between px-2 py-2 glass-card rounded-full shadow-lg border border-slate-200">
        {/* Brand */}
        <Link href="/" onClick={() => handleLinkClick("")} className="flex items-center gap-2 pl-4">
          <div className="w-8 h-8 bg-slate-900 text-tennis-green rounded-full flex items-center justify-center font-black text-sm">
            CF
          </div>
          <span className="font-bold text-slate-900 tracking-tight text-lg hidden sm:block">CourtFeeder</span>
        </Link>

        {/* Nav Links - Desktop */}
        <div className="hidden md:flex items-center bg-slate-100 rounded-full p-1 border border-slate-200 relative">
          <Link 
            href="/" 
            onClick={() => handleLinkClick("")}
            className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
              isHomeActive ? "text-slate-900 bg-white shadow-sm" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Beranda
          </Link>
          <Link 
            href="/#pricing" 
            onClick={() => handleLinkClick("#pricing")}
            className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
              isPricingActive ? "text-slate-900 bg-white shadow-sm" : "text-slate-500 hover:text-slate-900"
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
          <Link href="/booking" className="pill-btn pill-btn-dark py-2 px-4 sm:px-5 text-sm">
            Booking Mesin
          </Link>
          
          {/* Hamburger Mobile */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex items-center justify-center w-10 h-10 bg-slate-100 rounded-full text-slate-900"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 w-[90%] bg-white rounded-3xl shadow-2xl border border-slate-200 z-40 p-4 md:hidden flex flex-col gap-2">
          <Link 
            href="/" 
            onClick={() => handleLinkClick("")}
            className={`px-4 py-3 rounded-xl font-bold transition-colors ${isHomeActive ? "bg-slate-100 text-slate-900" : "text-slate-600"}`}
          >
            Beranda
          </Link>
          <Link 
            href="/#pricing" 
            onClick={() => handleLinkClick("#pricing")}
            className={`px-4 py-3 rounded-xl font-bold transition-colors ${isPricingActive ? "bg-slate-100 text-slate-900" : "text-slate-600"}`}
          >
            Paket & Harga
          </Link>
          <Link 
            href="/ticket" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="px-4 py-3 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-colors"
          >
            Tiket Saya
          </Link>
        </div>
      )}
    </>
  );
}
