import { Target, Award, Quote, CheckCircle2 } from "lucide-react";

export default function AboutView() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-20 space-y-24 animate-in fade-in duration-500" id="about_view_container">
      {/* Editorial Page Hero Section */}
      <section className="text-left max-w-4xl space-y-8" id="about_hero">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/[0.02] border border-white/10 text-white/40 font-mono text-[9px] uppercase tracking-[0.25em] rounded-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]"></span>
          Registry file // 002
        </div>
        
        <h1 className="text-[44px] sm:text-[68px] lg:text-[84px] leading-[0.9] font-light tracking-tighter text-white">
          Built for clear thinking and <span className="italic font-serif font-black text-orange-500">useful ideas.</span>
        </h1>
        
        <div className="flex items-start gap-6 ml-1">
          <div className="w-20 h-[1px] bg-white/20 mt-3 shrink-0 hidden sm:block"></div>
          <p className="max-w-xl text-neutral-400 font-light italic text-base leading-relaxed">
            DarkVerse Articles is an independent publishing node designed for engineers, founders, and creators willing to experiment. We write about automation, technology strategy, and operational minimalism.
          </p>
        </div>
      </section>

      {/* Split Mission Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6" id="about_cards_grid">
        <div className="p-8 sm:p-10 rounded-sm bg-white/[0.01] border border-white/10 space-y-6 relative overflow-hidden group hover:border-orange-500/30 transition-all shadow-xl">
          <div className="w-10 h-10 rounded-sm bg-orange-500/10 border border-orange-500/25 flex items-center justify-center text-orange-500 font-serif font-bold italic text-sm">
            01
          </div>
          <h3 className="text-2xl font-serif italic text-white tracking-tight">Systematic Focus</h3>
          <p className="text-neutral-401 text-sm font-light leading-relaxed text-neutral-400">
            We write practical, system-focused articles designed to cut through superficial marketing buzz. From running automated integrations on small databases to deploying micro AI tools, our goal is to show how lean configurations save small teams hours of weekly operations.
          </p>
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-tr from-orange-500/5 to-transparent blur-md pointer-events-none" />
        </div>

        <div className="p-8 sm:p-10 rounded-sm bg-white/[0.01] border border-white/10 space-y-6 relative overflow-hidden group hover:border-orange-500/30 transition-all shadow-xl">
          <div className="w-10 h-10 rounded-sm bg-orange-500/10 border border-orange-500/25 flex items-center justify-center text-orange-500 font-serif font-bold italic text-sm">
            02
          </div>
          <h3 className="text-2xl font-serif italic text-white tracking-tight">Craft over Volume</h3>
          <p className="text-neutral-401 text-sm font-light leading-relaxed text-neutral-400">
            Published and curated by Yash, a writer looking for high density content. DarkVerse doesn't spam newsletter lists or target hollow SEO traffic metrics. We believe beautifully formatted typography, concise layouts, and practical codes are the finest medium for information transmission.
          </p>
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-tr from-orange-500/5 to-transparent blur-md pointer-events-none" />
        </div>
      </section>

      {/* Editorial Decorative Quote */}
      <section className="p-8 sm:p-12 border border-white/10 bg-white/[0.02] max-w-4xl mx-auto space-y-6 text-center relative rounded-sm" id="about_editorial_quote">
        <Quote className="w-8 h-8 text-orange-500/30 mx-auto" />
        <p className="text-base sm:text-lg font-light text-neutral-200 tracking-tight leading-relaxed italic max-w-2xl mx-auto">
          "The best systems don't speed up standard operations; they eliminate the volume of mundane tasks that need to be performed by individuals in the first place."
        </p>
        <div className="text-[9px] font-mono tracking-widest text-orange-500 uppercase">
          — DarkVerse Editorial Philosophy
        </div>
      </section>
    </div>
  );
}
