import React, { useState } from "react";
import { Mail } from "lucide-react";

interface NewsletterProps {
  onAddToast: (message: string, type: "success" | "error" | "info") => void;
}

export default function Newsletter({ onAddToast }: NewsletterProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);

    setTimeout(() => {
      console.log("Newsletter signup:", email);
      onAddToast("Protocol initialized — check your inbox for verification archives.", "success");
      setEmail("");
      setLoading(false);
    }, 600);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12" id="newsletter_footer_section">
      <div className="relative rounded-sm overflow-hidden border border-white/10 bg-[#0e0e0e]/40 p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl backdrop-blur-md">
        <div className="space-y-4 max-w-lg text-left relative z-10">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-white/[0.02] border border-white/10 text-white/40 font-mono text-[8px] uppercase tracking-[0.25em] rounded-sm">
            <span className="w-1 h-1 rounded-full bg-orange-500 animate-pulse"></span>
            Weekly Dispatch
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-white tracking-tighter leading-none font-serif italic">
            Readings & <span className="text-orange-500 font-semibold font-serif">system updates.</span>
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">
            Subscribers receive direct logs of software architectures, productivity deepdives, and creator workflow designs twice a month. Clear and actionable. No noise.
          </p>
        </div>

        {/* Subscription input form */}
        <div className="w-full lg:max-w-md shrink-0 relative z-10">
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-stretch gap-2 bg-[#080808] p-2 rounded-sm border border-white/10 shadow-xl">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="REGISTRY@DOMAIN.COM"
                className="w-full bg-transparent text-xs font-mono uppercase tracking-widest text-white placeholder-neutral-700 outline-none py-3.5 pl-12 pr-4"
                id="newsletter_email_input"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-mono text-[10px] uppercase tracking-[0.2em] font-extrabold rounded-sm transition-all disabled:opacity-50 disabled:pointer-events-none shrink-0 cursor-pointer text-center"
              id="newsletter_subscribe_btn"
            >
              {loading ? "INITIALIZING..." : "SUBSCRIBE"}
            </button>
          </form>
        </div>

        {/* Backdrop faint ambient glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-500/[0.02] blur-3xl pointer-events-none rounded-full" />
      </div>
    </section>
  );
}
