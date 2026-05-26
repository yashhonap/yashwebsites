import { SERVICES } from "../data";
import { Compass, Cpu, PenTool, ArrowRight, Server } from "lucide-react";

interface ServicesViewProps {
  onNavigate: (view: any) => void;
}

export default function ServicesView({ onNavigate }: ServicesViewProps) {
  // Map icons
  const getIcon = (glyph: string) => {
    switch (glyph) {
      case "✦":
        return <PenTool className="w-5 h-5 text-orange-400" />;
      case "⚙":
        return <Cpu className="w-5 h-5 text-orange-400" />;
      case "🧭":
        return <Compass className="w-5 h-5 text-orange-400" />;
      default:
        return <Server className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 space-y-20 animate-in fade-in duration-500" id="services_view_container">
      {/* Services Header */}
      <section className="text-left max-w-4xl space-y-6" id="services_hero">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/[0.02] border border-white/10 text-white/40 font-mono text-[9px] uppercase tracking-[0.25em] rounded-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]"></span>
          Consulting Registry / Offerings
        </div>
        
        <h1 className="text-[44px] sm:text-[68px] lg:text-[84px] leading-[0.9] font-light tracking-tighter text-white">
          Consulting, writing, & <span className="italic font-serif font-black text-orange-500">product narrative.</span>
        </h1>
        
        <div className="flex items-start gap-6 ml-1">
          <div className="w-20 h-[1px] bg-white/20 mt-3 shrink-0 hidden sm:block"></div>
          <p className="max-w-xl text-neutral-400 font-light italic text-base leading-relaxed">
            High Density editorial planning, operational tool mapping, and technical messaging pipelines custom-tailored to move with precision.
          </p>
        </div>
      </section>

      {/* Services Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services_grid">
        {SERVICES.map((srv) => {
          return (
            <div
              key={srv.id}
              className="group rounded-sm bg-white/[0.012] border border-white/10 p-8 flex flex-col justify-between transition-all duration-350 hover:border-orange-500/30 hover:bg-white/[0.035] shadow-xl hover:-translate-y-1"
              id={`service_card_${srv.id}`}
            >
              <div className="space-y-6">
                <div className="w-10 h-10 rounded-sm bg-orange-500/10 border border-orange-500/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-350">
                  {getIcon(srv.icon)}
                </div>
                
                <h3 className="text-xl font-serif italic text-white tracking-tight group-hover:text-orange-400 transition-colors">
                  {srv.title}
                </h3>
                
                <p className="text-neutral-400 text-sm font-light leading-relaxed">
                  {srv.description}
                </p>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => onNavigate("contact")}
                  className="w-full py-2.5 px-4 text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-400 bg-white/5 border border-white/10 rounded-sm hover:-translate-y-0.5 hover:bg-orange-500 hover:text-white hover:border-transparent transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  Inquire Now
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Trust Quote / Bottom banner */}
      <section className="rounded-sm bg-white/[0.01] border border-white/10 p-8 sm:p-14 text-left relative overflow-hidden" id="services_cta_banner">
        <div className="max-w-3xl space-y-6 relative z-10">
          <h2 className="text-2xl sm:text-3xl font-serif italic text-white tracking-tight leading-snug">
            Need a custom design of programmatic API workflows or high fidelity research essays?
          </h2>
          <p className="text-neutral-400 text-sm font-light max-w-xl leading-relaxed">
            Write me with details of your team's stack. We configure highly specialized scripts, automate content pipelines, and build gorgeous reading interfaces.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate("contact")}
              className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-mono text-[10px] uppercase tracking-[0.2em] rounded-sm transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-orange-500/10 cursor-pointer inline-flex items-center gap-2"
              id="services_banner_btn"
            >
              Inquire Collaboration
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-orange-500/[0.02] rounded-full blur-3xl pointer-events-none" />
      </section>
    </div>
  );
}
