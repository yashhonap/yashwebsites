import React, { useState } from "react";
import { Mail, Send, User, FileText } from "lucide-react";

interface ContactViewProps {
  onAddToast: (message: string, type: "success" | "error" | "info") => void;
}

export default function ContactView({ onAddToast }: ContactViewProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Mock network lag
    setTimeout(() => {
      console.log("Contact form submission:", { name, email, message });
      
      onAddToast("Submission logged — Yash will contact you back soon.", "success");
      
      // Reset
      setName("");
      setEmail("");
      setMessage("");
      setLoading(false);
    }, 800);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 space-y-16 animate-in fade-in duration-500 relative" id="contact_view_container">
      {/* Page Hero */}
      <section className="text-left max-w-4xl space-y-6" id="contact_hero">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/[0.02] border border-white/10 text-white/40 font-mono text-[9px] uppercase tracking-[0.25em] rounded-sm">
          <Mail className="w-3.5 h-3.5 text-orange-400" />
          Collaborate / Exchange
        </div>
        
        <h1 className="text-[44px] sm:text-[68px] lg:text-[84px] leading-[0.9] font-light tracking-tighter text-white">
          Let’s write <span className="italic font-serif font-black text-orange-500">together.</span>
        </h1>
        
        <p className="text-neutral-400 text-sm font-light max-w-lg leading-relaxed italic">
          Send a detailed message to chat about custom editorial packages, AI strategy briefs, or configuring automation pipelines.
        </p>
      </section>

      {/* Styled Form Frame */}
      <section className="max-w-2xl text-left" id="contact_form_box">
        <div className="bg-white/[0.012] border border-white/10 rounded-sm p-8 sm:p-10 shadow-2xl relative overflow-hidden">
          
          <form onSubmit={handleSubmit} className="space-y-6" id="form-contact">
            {/* Name Input */}
            <div className="space-y-2">
              <label htmlFor="name-input" className="flex items-center gap-2 text-neutral-300 text-xs font-mono uppercase tracking-widest font-bold">
                <User className="w-4 h-4 text-orange-400" />
                Name / Client ID
              </label>
              <input
                id="name-input"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="REGISTRY NAME"
                className="w-full bg-[#080808] border border-white/10 hover:border-white/15 focus:border-orange-500 text-xs font-mono uppercase tracking-widest rounded-sm py-4 px-4 text-white placeholder-neutral-700 outline-none transition-all focus:ring-4 focus:ring-orange-500/10"
              />
            </div>

            {/* Email Input */}
            <div className="space-y-2">
              <label htmlFor="email-input" className="flex items-center gap-2 text-neutral-300 text-xs font-mono uppercase tracking-widest font-bold">
                <Mail className="w-4 h-4 text-orange-400" />
                Email / Return Address
              </label>
              <input
                id="email-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="CLIENT@DOMAIN.COM"
                className="w-full bg-[#080808] border border-white/10 hover:border-white/15 focus:border-orange-500 text-xs font-mono uppercase tracking-widest rounded-sm py-4 px-4 text-white placeholder-neutral-700 outline-none transition-all focus:ring-4 focus:ring-orange-500/10"
              />
            </div>

            {/* Message Textarea */}
            <div className="space-y-2">
              <label htmlFor="message-input" className="flex items-center gap-2 text-neutral-300 text-xs font-mono uppercase tracking-widest font-bold">
                <FileText className="w-4 h-4 text-orange-400" />
                Message Brief / Protocol
              </label>
              <textarea
                id="message-input"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="DESCRIBE THE SCOPE OF THE EDITORIAL PIECE OR TOOLING AUTOMATION PROJECT..."
                className="w-full bg-[#080808] border border-white/10 hover:border-white/15 focus:border-orange-500 text-xs font-mono uppercase tracking-widest rounded-sm py-4 px-4 text-white placeholder-neutral-700 outline-none transition-all focus:ring-4 focus:ring-orange-500/10 resize-y min-h-[120px]"
              />
            </div>

            {/* Submit Action */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 px-6 bg-orange-500 hover:bg-orange-600 text-white font-mono text-[10px] uppercase tracking-[0.25em] font-extrabold rounded-sm shadow-xl shadow-orange-500/10 transition-all duration-350 hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 cursor-pointer"
                id="contact_form_submit_btn"
              >
                {loading ? (
                  "AUTHENTICATING DATA..."
                ) : (
                  <>
                    Transmit Message
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Faint accent decoration */}
          <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-orange-500/5 blur-2xl pointer-events-none rounded-full" />
        </div>
      </section>
    </div>
  );
}
