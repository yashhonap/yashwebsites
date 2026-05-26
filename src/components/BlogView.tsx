import { useState, useMemo, React } from "react";
import { Article } from "../types";
import { Search, Clock, ArrowRight, BookOpen } from "lucide-react";

interface BlogViewProps {
  articles: Article[];
  onNavigate: (view: any, slug?: string) => void;
}

export default function BlogView({ articles, onNavigate }: BlogViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Dynamically extract categories
  const categories = useMemo(() => {
    const list = new Set(articles.map((a) => a.category));
    return ["All", ...Array.from(list)];
  }, [articles]);

  // Filter list
  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat =
        selectedCategory === "All" || article.category === selectedCategory;
      return matchesSearch && matchesCat;
    });
  }, [articles, searchQuery, selectedCategory]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 space-y-16 animate-in fade-in duration-500 relative" id="blog_view_container">
      {/* Background watermark */}
      <div className="absolute top-12 left-12 text-[180px] sm:text-[300px] leading-none font-black text-white/[0.012] select-none pointer-events-none tracking-tighter font-serif">FEED</div>

      {/* Blog Page Hero */}
      <section className="text-left max-w-4xl space-y-6 relative z-10" id="blog_hero_header">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/[0.02] border border-white/10 text-white/40 font-mono text-[9px] uppercase tracking-[0.25em] rounded-sm">
          <BookOpen className="w-3.5 h-3.5 text-orange-400" />
          The Library Archive / Search Index
        </div>
        
        <h1 className="text-[44px] sm:text-[68px] lg:text-[84px] leading-[0.9] font-light tracking-tighter text-white">
          The Curated <span className="italic font-serif font-black text-orange-500">Writing.</span>
        </h1>
        
        <p className="text-neutral-400 text-sm font-light max-w-lg leading-relaxed italic">
          Filter publications by general category or search for deep technical concepts directly. Everything is stored for permanent offline reference.
        </p>
      </section>

      {/* Dynamic Filter Controls */}
      <section className="space-y-6 max-w-full relative z-10" id="blog_filters_box">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              placeholder="FILTER INDEX BY KEYWORDS OR TITLES..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#080808] border border-white/10 hover:border-white/15 focus:border-orange-500 rounded-sm py-3 px-12 text-xs font-mono uppercase tracking-widest text-white placeholder-neutral-600 outline-none transition-all"
              id="article_search_input"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 items-center" id="article_category_pills">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-sm text-[9px] font-mono uppercase tracking-widest cursor-pointer transition-all border ${
                  selectedCategory === cat
                    ? "bg-orange-500/10 border-orange-500/40 text-orange-400 font-bold"
                    : "bg-white/[0.02] text-neutral-400 hover:text-white hover:bg-white/5 border-white/5"
                }`}
                id={`category_pill_${cat.replace(/\s+/g, "_")}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Feed Grid */}
      <section className="max-w-6xl mx-auto relative z-10" id="blog_feed_results">
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => onNavigate("blog", article.slug)}
                className="group cursor-pointer rounded-sm bg-white/[0.01] border border-white/5 p-4 overflow-hidden transition-all duration-300 hover:border-orange-500/35 hover:-translate-y-1.5 shadow-xl hover:bg-white/[0.02]"
                id={`blog_article_card_${article.id}`}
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
                    <span className="text-orange-400/80 font-bold">{article.category}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.read_time}
                    </span>
                  </div>

                  <h2 className="text-white text-lg font-serif italic tracking-tight line-clamp-2 group-hover:text-orange-400 transition-colors leading-snug">
                    {article.title}
                  </h2>

                  <p className="text-neutral-400 text-xs font-light line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.15em] text-neutral-400 group-hover:text-white transition-colors">
                    <span>INDEX / DEPT-0{article.id}</span>
                    <div className="flex items-center gap-1 text-orange-400">
                      Access File
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white/[0.01] border border-white/5 rounded-sm space-y-4 max-w-2xl mx-auto" id="no_articles_found">
            <p className="text-neutral-400 font-mono text-xs uppercase tracking-widest">No matching publications found.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="text-xs font-mono uppercase text-orange-400 underline hover:text-orange-300"
            >
              Reset Search & Filter Index
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
