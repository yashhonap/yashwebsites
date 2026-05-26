import { useState } from "react";
import { ActiveView } from "../types";
import { Sparkles, Menu, X } from "lucide-react";

interface NavbarProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView, slug?: string) => void;
}

export default function Navbar({ activeView, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "Home", view: "home" as ActiveView },
    { label: "About", view: "about" as ActiveView },
    { label: "Services", view: "services" as ActiveView },
    { label: "Blog", view: "blog" as ActiveView },
    { label: "Gallery", view: "gallery" as ActiveView },
    { label: "Contact", view: "contact" as ActiveView },
  ];

  const handleLinkClick = (view: ActiveView) => {
    onNavigate(view);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#080808]/90 border-b border-white/10" id="main_navbar">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-20">
          {/* Logo Brand */}
          <button
            onClick={() => handleLinkClick("home")}
            className="flex items-center gap-3 cursor-pointer group text-left"
            id="brand_logo_btn"
          >
            <div className="w-10 h-10 rounded-sm bg-orange-500/10 border border-orange-500/25 flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="font-serif italic font-black text-orange-500 text-lg">✦</span>
            </div>
            <div>
              <span className="font-serif italic font-black text-xl tracking-tighter text-white">
                DarkVerse
              </span>
              <span className="block text-[8px] font-mono tracking-[0.25em] text-neutral-500 uppercase font-bold">
                SYSTEM ACTIVE / NODE 7
              </span>
            </div>
          </button>

          {/* Dynamic Active Indicator Dot for System active */}
          <div className="hidden lg:flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)] animate-pulse"></div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-neutral-500">Established MMXIV</span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-2" id="desktop_nav_links">
            {menuItems.map((item) => (
              <button
                key={item.view}
                onClick={() => handleLinkClick(item.view)}
                className={`px-4 py-1.5 rounded-sm text-xs uppercase tracking-widest font-mono transition-all duration-300 cursor-pointer ${
                  activeView === item.view
                    ? "bg-orange-500/10 border border-orange-500/30 text-orange-400 font-bold"
                    : "text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
                id={`navbar_link_${item.view}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-sm text-neutral-400 hover:text-white hover:bg-white/5 transition-all outline-none border border-white/10"
            id="mobile_hamburger_btn"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Menu Drawer */}
      {isOpen && (
        <div className="md:hidden border-b border-white/10 bg-[#080808] absolute w-full left-0 transition-all shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200" id="mobile_nav_drawer">
          <div className="px-4 py-4 space-y-1.5 max-w-6xl mx-auto">
            {menuItems.map((item) => (
              <button
                key={item.view}
                onClick={() => handleLinkClick(item.view)}
                className={`w-full text-left px-4 py-2.5 rounded-sm text-xs font-mono uppercase tracking-widest transition-all ${
                  activeView === item.view
                    ? "bg-orange-500/10 border border-orange-500/30 text-orange-400"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
                id={`mobile_nav_link_${item.view}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
