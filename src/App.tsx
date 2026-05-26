import { useState, useEffect } from "react";
import { ARTICLES } from "./data";
import { ActiveView, Toast } from "./types";

// Page Views
import Navbar from "./components/Navbar";
import HomeView from "./components/HomeView";
import AboutView from "./components/AboutView";
import ServicesView from "./components/ServicesView";
import BlogView from "./components/BlogView";
import ArticleDetailView from "./components/ArticleDetailView";
import GalleryView from "./components/GalleryView";
import ContactView from "./components/ContactView";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import ToastContainer from "./components/ToastContainer";

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>("home");
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Smooth scroll to top when changing views
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeView, selectedArticleSlug]);

  // Global toast actions
  const addToast = (message: string, type: "success" | "error" | "info" = "success") => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto delete after 5 seconds
    setTimeout(() => {
      removeToast(id);
    }, 5000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Nav actions
  const handleNavigate = (view: ActiveView, slug?: string) => {
    if (slug) {
      // Find matching article
      const item = ARTICLES.find((a) => a.slug === slug);
      if (item) {
        setActiveView("blog");
        setSelectedArticleSlug(slug);
      } else {
        addToast("Requested article was not found.", "error");
        setActiveView("blog");
        setSelectedArticleSlug(null);
      }
    } else {
      setActiveView(view);
      setSelectedArticleSlug(null);
    }
  };

  // Render the current view
  const renderContent = () => {
    switch (activeView) {
      case "home":
        return <HomeView articles={ARTICLES} onNavigate={handleNavigate} />;
      case "about":
        return <AboutView />;
      case "services":
        return <ServicesView onNavigate={handleNavigate} />;
      case "blog":
        if (selectedArticleSlug) {
          const article = ARTICLES.find((a) => a.slug === selectedArticleSlug);
          if (article) {
            return (
              <ArticleDetailView
                article={article}
                allArticles={ARTICLES}
                onNavigate={handleNavigate}
              />
            );
          }
        }
        return <BlogView articles={ARTICLES} onNavigate={handleNavigate} />;
      case "gallery":
        return <GalleryView />;
      case "contact":
        return <ContactView onAddToast={addToast} />;
      default:
        return <HomeView articles={ARTICLES} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div
      className="min-h-screen text-[#e0e0e0] flex flex-col justify-between selection:bg-orange-500 selection:text-black"
      style={{
        backgroundColor: "#080808",
        backgroundImage: `
          radial-gradient(circle at top left, rgba(249, 115, 22, 0.10), transparent 48rem),
          radial-gradient(circle at top right, rgba(255, 255, 255, 0.02), transparent 42rem),
          radial-gradient(circle at 50% 50%, rgba(249, 115, 22, 0.03), transparent 50rem)
        `,
      }}
      id="cosmic_dark_wrapper"
    >
      <div>
        {/* Dynamic Nav Header */}
        <Navbar activeView={activeView} onNavigate={handleNavigate} />

        {/* Dynamic Route Content container */}
        <div className="py-8">
          {renderContent()}
        </div>
      </div>

      <div>
        {/* Newsletters bottom subscription section */}
        <Newsletter onAddToast={addToast} />

        {/* Dynamic Footer with links */}
        <Footer onNavigate={handleNavigate} />
      </div>

      {/* Pop up dynamic flash warnings */}
      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />
    </div>
  );
}
