import { useState, useEffect } from "react";
import { Article } from "../types";
import { ArrowLeft, Clock, Calendar, User, BookOpen } from "lucide-react";

interface ArticleDetailViewProps {
  article: Article;
  allArticles: Article[];
  onNavigate: (view: any, slug?: string) => void;
}

export default function ArticleDetailView({ 
  article, 
  allArticles, 
  onNavigate 
}: ArticleDetailViewProps) {
  // Get recommendation list (all articles except current)
  const recommendations = allArticles.filter((item) => item.id !== article.id);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min((window.scrollY / totalHeight) * 100, 100);
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-20 space-y-8 animate-in" id="article_detail_page">
      {/* Scroll Progress Indicator Bar */}
      <div 
        className="fixed top-0 left-0 w-full h-[3px] bg-white/[0.03] z-[100] pointer-events-none" 
        id="scroll_progress_indicator_container"
      >
        <div 
          className="h-full bg-orange-500 transition-all duration-75 ease-out shadow-[0_0_8px_rgba(249,115,22,0.8)]"
          style={{ width: `${scrollProgress}%` }}
          id="scroll_progress_indicator_bar"
        />
      </div>

      {/* Back button */}
      <button
        onClick={() => onNavigate("blog")}
        className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 hover:text-white transition-colors cursor-pointer group"
        id="btn_back_to_blog"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        Back to blog index
      </button>

      {/* Main Grid: Content + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Post Display */}
        <main className="lg:col-span-8 rounded-sm bg-white/[0.01] border border-white/10 overflow-hidden shadow-2xl" id="article_main_content">
          {/* Cover image */}
          <div className="relative aspect-[21/9] sm:aspect-[16/7] w-full bg-neutral-900 border-b border-white/15">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-6 text-[10px] font-mono text-white/40 tracking-[0.25em]">
              FILE / REF-{article.slug.toUpperCase().slice(0, 12)}
            </div>
          </div>

          {/* Article Info */}
          <div className="px-6 py-8 sm:p-10 space-y-6">
            <div className="flex flex-wrap gap-4 items-center text-[10px] font-mono uppercase tracking-widest text-[#a3a3a3]" id="article_meta_row">
              <span className="px-2.5 py-1 text-[9px] font-bold text-orange-400 bg-orange-400/10 border border-orange-400/25 rounded-sm">
                {article.category}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                {article.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-neutral-500" />
                {article.read_time}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tighter leading-tight font-serif italic border-b border-white/5 pb-8">
              {article.title}
            </h1>

            {/* Injected HTML Body */}
            <article 
              className="prose prose-invert max-w-none text-neutral-300 leading-relaxed space-y-6 text-sm sm:text-base pt-4"
              dangerouslySetInnerHTML={{ __html: article.content }}
              id="article_body_raw"
            />
          </div>
        </main>

        {/* Right Column: Sidebar */}
        <aside className="lg:col-span-4 space-y-6" id="article_sidebar">
          {/* Author info card */}
          <div className="p-6 rounded-sm bg-white/[0.01] border border-white/10 space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-orange-500/10 border border-orange-500/25 flex items-center justify-center">
                <User className="w-5 h-5 text-orange-400 font-bold" />
              </div>
              <div>
                <span className="block text-[8px] font-mono uppercase tracking-widest text-neutral-500 font-bold">Author</span>
                <span className="text-white font-bold text-sm tracking-tight">{article.author || "Editorial Team"}</span>
              </div>
            </div>
            <p className="text-neutral-400 text-xs font-light leading-relaxed italic">
              Yash is a writer, systems designer, and workflow orchestrator covering AI tools, operational simplicity, and digital publishing ergonomics.
            </p>
          </div>

          {/* More articles sidecard */}
          {recommendations.length > 0 && (
            <div className="p-6 rounded-sm bg-white/[0.01] border border-white/10 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <BookOpen className="w-4 h-4 text-orange-400" />
                <h3 className="text-white font-mono text-[10px] uppercase tracking-widest font-bold">Archived Logs</h3>
              </div>
              <div className="space-y-3" id="sidebar_recommendations">
                {recommendations.map((rec) => (
                  <button
                    key={rec.id}
                    onClick={() => onNavigate("blog", rec.slug)}
                    className="w-full text-left p-3 rounded-sm hover:bg-white/5 border border-transparent hover:border-white/5 transition-all flex gap-3 cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-sm overflow-hidden shrink-0 bg-neutral-950 border border-white/5">
                      <img src={rec.image} alt={rec.title} className="w-full h-full object-cover opacity-80" />
                    </div>
                    <div className="space-y-1 min-w-0 flex-1">
                      <h4 className="text-white text-xs font-serif italic truncate group-hover:text-orange-400 transition-colors">
                        {rec.title}
                      </h4>
                      <span className="block text-[8px] font-mono tracking-wider text-neutral-500 uppercase">{rec.category}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
