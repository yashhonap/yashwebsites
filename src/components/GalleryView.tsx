import React, { useState } from "react";
import { GALLERY_IMAGES } from "../data";
import { Image, X, ChevronLeft, ChevronRight, Eye } from "lucide-react";

export default function GalleryView() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIdx !== null) {
      setActiveIdx((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev! - 1));
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIdx !== null) {
      setActiveIdx((prev) => (prev === GALLERY_IMAGES.length - 1 ? 0 : prev! + 1));
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 space-y-16 animate-in fade-in duration-500 relative" id="gallery_view_container">
      {/* Background decoration */}
      <div className="absolute top-0 right-14 text-[200px] sm:text-[340px] leading-none font-black text-white/[0.012] select-none pointer-events-none tracking-tighter font-serif">GALLERY</div>

      {/* Page Hero */}
      <section className="text-left max-w-4xl space-y-6 relative z-10" id="gallery_hero">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/[0.02] border border-white/10 text-white/40 font-mono text-[9px] uppercase tracking-[0.25em] rounded-sm">
          <Image className="w-3.5 h-3.5 text-orange-400" />
          Moodboards / Installations
        </div>
        
        <h1 className="text-[44px] sm:text-[68px] lg:text-[84px] leading-[0.9] font-light tracking-tighter text-white">
          Visual <span className="italic font-serif font-black text-orange-500">Inspiration.</span>
        </h1>
        
        <p className="text-neutral-400 text-sm font-light max-w-lg leading-relaxed italic">
          A small choice of digital assets with high contrast lighting, cinematic depths, and editorial references to complement the writing.
        </p>
      </section>

      {/* Grid gallery */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10" id="gallery_grid">
        {GALLERY_IMAGES.map((url, idx) => (
          <div
            key={url}
            onClick={() => setActiveIdx(idx)}
            className="group relative aspect-square rounded-sm border border-white/10 bg-[#080808] overflow-hidden cursor-pointer shadow-xl transition-all duration-300 hover:border-orange-500/30"
            id={`gallery_img_wrapper_${idx}`}
          >
            <img
              src={url}
              alt={`Gallery image ${idx + 1}`}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
            {/* Hover visual scan effect */}
            <div className="absolute inset-0 bg-neutral-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="p-3 bg-orange-500 text-white rounded-sm shadow-xl scale-95 group-hover:scale-100 transition-transform flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest font-bold">
                <Eye className="w-4 h-4" />
                View Plate
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Interactive Lightbox Viewer Modal */}
      {activeIdx !== null && (
        <div
          onClick={() => setActiveIdx(null)}
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-12 transition-all animate-in fade-in duration-200"
          id="gallery_lightbox_modal"
        >
          {/* Close button */}
          <button
            onClick={() => setActiveIdx(null)}
            className="absolute top-6 right-6 p-2 rounded-sm bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white transition-all border border-white/10"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Navigation Controls */}
          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/5 hover:bg-orange-500/20 text-neutral-300 hover:text-orange-400 transition-all border border-white/10"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/5 hover:bg-orange-500/20 text-neutral-300 hover:text-orange-400 transition-all border border-white/10"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Large image wrapper */}
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="relative max-w-4xl max-h-[80vh] rounded-sm overflow-hidden border border-white/10 shadow-2xl"
          >
            <img
              src={GALLERY_IMAGES[activeIdx]}
              alt={`Expanded item ${activeIdx + 1}`}
              className="w-full h-full object-contain bg-neutral-950"
              referrerPolicy="no-referrer"
            />
            {/* Index label */}
            <div className="absolute bottom-4 left-6 right-6 text-center">
              <span className="px-3 py-1.5 rounded-sm bg-black/80 border border-white/10 text-[9px] text-neutral-400 font-mono uppercase tracking-wider">
                REF / INST-0{activeIdx + 1} OF 0{GALLERY_IMAGES.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
