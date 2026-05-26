import { Article } from "../types";
import { ArrowRight, Clock, Star, Sparkles } from "lucide-react";

interface HomeViewProps {
  articles: Article[];
  onNavigate: (view: any, slug?: string) => void;
}

export default function HomeView({ articles, onNavigate }: HomeViewProps) {
  const featured = articles[0]; // First item

  return (
    <div className="space-y-28 pb-12 animate-in fade-in duration-500 relative overflow-hidden" id="home_view_container">
      {/* Background elegant wordmark */}
      <div className="absolute top-12 right-0 text-[180px] sm:text-[320px] lg:text-[420px] leading-none font-black text-white/[0.015] -mr-32 select-none pointer-events-none tracking-tighter font-serif">DARK</div>

      {/* Hero Header */}
      <header className="pt-8 sm:pt-16 max-w-6xl mx-auto px-4 sm:px-6 relative z-10" id="hero_header">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/[0.02] border border-white/10 text-white/40 font-mono text-[9px] uppercase tracking-[0.25em] rounded-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]"></span>
              Aesthetic Noir Publication
            </div>

            <h1 className="text-[52px] sm:text-[76px] lg:text-[96px] leading-[0.85] font-light tracking-tighter text-white">
              The Art of<br/>
              <span className="italic font-serif font-black text-orange-500">Ideas.</span>
            </h1>

            <div className="flex items-start gap-6 ml-1">
              <div className="w-16 h-[1px] bg-white/20 mt-3 shrink-0 hidden sm:block"></div>
              <p className="max-w-md text-sm text-neutral-400 font-light italic leading-relaxed">
                A digital space dedicated to the intersection of code architectures, mindful business workflows, and cinematic shadow. Exploring the boundaries of raw automation and visual design.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => onNavigate("blog")}
                className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-mono text-[10px] uppercase tracking-[0.2em] rounded-sm transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-orange-500/10 cursor-pointer flex items-center gap-2"
                id="hero_btn_explore"
              >
                Explore Archive
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onNavigate("contact")}
                className="px-6 py-2.5 border border-white/20 hover:border-white rounded-sm font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-300 hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
                id="hero_btn_contact"
              >
                Access Vault
              </button>
            </div>
          </div>

          {/* Right Hero Card Display */}
          {featured && (
            <div className="lg:col-span-5 flex justify-center lg:justify-end" id="hero_featured_card_container">
              <div 
                className="group relative w-full max-w-[340px] p-5 bg-white/[0.02] border border-white/10 backdrop-blur-md rounded-sm overflow-hidden hover:border-orange-500/40 transition-all cursor-pointer shadow-2xl"
                onClick={() => onNavigate("blog", featured.slug)}
                id="hero_featured_card"
              >
                <div className="relative aspect-[4/5] bg-neutral-900 rounded-sm mb-4 overflow-hidden border border-white/10">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/10 to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 text-[9px] font-mono text-white/40 tracking-widest">
                    REF / {featured.slug.toUpperCase().slice(0, 10)}.JPG
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono uppercase tracking-[0.15em] text-orange-400">
                      {featured.category}
                    </span>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
                      / {featured.read_time}
                    </span>
                  </div>
                  <h3 className="text-white text-lg font-serif italic mb-1 line-clamp-2 leading-tight group-hover:text-orange-400 transition-colors">
                    {featured.title}
                  </h3>
                  <p className="text-[11px] text-neutral-400 leading-relaxed font-light line-clamp-2 italic">
                    {featured.excerpt}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Featured Articles Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10" id="latest_articles_section">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 border-b border-white/10 pb-10" id="latest_articles_heading_block">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-[10px] font-mono text-orange-500 uppercase tracking-[0.3em]">
              <Star className="w-3 h-3 text-orange-500 fill-orange-500/30" />
              Curated Workspace / Registry
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-white tracking-tighter leading-none">
              Featured <span className="italic font-serif font-semibold text-orange-500">Writing</span>
            </h2>
          </div>
          <p className="text-neutral-400 text-xs sm:text-sm font-light max-w-sm leading-relaxed italic">
            "A library is an archive of decisions." Start with our foundational post on small business integrations and trace your digital growth.
          </p>
        </div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="latest_articles_grid">
          {articles.map((article) => (
            <article
              key={article.id}
              onClick={() => onNavigate("blog", article.slug)}
              className="group cursor-pointer rounded-sm bg-white/[0.01] border border-white/5 p-4 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/30 hover:bg-white/[0.02] shadow-xl"
              id={`article_card_${article.id}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900 border border-white/5 rounded-sm">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-75"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/40 to-transparent pointer-events-none" />
              </div>

              <div className="pt-6 space-y-4">
                <div className="flex items-center justify-between text-[9px] font-mono tracking-widest text-neutral-500 uppercase">
                  <span className="text-orange-400/80 font-semibold">{article.category}</span>
                  <span>{article.read_time}</span>
                </div>

                <h3 className="text-white text-lg font-serif italic tracking-tight line-clamp-2 group-hover:text-orange-400 transition-colors leading-snug">
                  {article.title}
                </h3>

                <p className="text-neutral-400 text-xs font-light line-clamp-3 leading-relaxed">
                  {article.excerpt}
                </p>

                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.15em] text-neutral-400 group-hover:text-white transition-colors">
                  <span>REF / ARCHIVE-{article.id}</span>
                  <div className="flex items-center gap-1 text-orange-400">
                    Read Post <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
