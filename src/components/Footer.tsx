import { ActiveView } from "../types";
import { ArrowUp } from "lucide-react";

interface FooterProps {
  onNavigate: (view: ActiveView) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-[#080808] pb-12 pt-16 relative z-10" id="main_footer">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Top footer row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/5">
          <button
            onClick={() => onNavigate("home")}
            className="flex items-center gap-3 text-left cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-sm bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
              <span className="font-serif italic font-black text-orange-500 text-sm">✦</span>
            </div>
            <div>
              <span className="font-serif italic font-black text-lg text-white leading-none">DarkVerse</span>
              <span className="block text-[8px] font-mono text-neutral-500 uppercase tracking-widest leading-none mt-1">
                Registry Established MMXIV
              </span>
            </div>
          </button>

          {/* Quick links */}
          <div className="flex flex-wrap gap-x-8 gap-y-3" id="footer_links_row">
            {(["about", "services", "blog", "contact"] as ActiveView[]).map((view) => (
              <button
                key={view}
                onClick={() => onNavigate(view)}
                className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400 hover:text-orange-400 transition-colors cursor-pointer"
              >
                {view}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
          <p>© {currentYear} DarkVerse Articles. Built for beautiful publishing and minimal setups.</p>
          
          <button
            onClick={handleScrollToTop}
            className="group py-1.5 px-3 rounded-sm bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-all flex items-center gap-2 border border-white/10 cursor-pointer"
            id="btn_scroll_to_top"
          >
            Ascend to Top
            <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
