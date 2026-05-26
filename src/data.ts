import { Article, Service } from "./types";

export const ARTICLES: Article[] = [
  {
    id: 1,
    slug: "how-small-businesses-can-use-ai",
    title: "How Small Businesses Can Use AI to Save Time, Reduce Costs, and Grow Faster",
    author: "Yash",
    category: "AI & Business",
    date: "May 27, 2026",
    read_time: "7 min read",
    excerpt: "AI is helping small businesses reclaim time, reduce costs, and compete with larger companies using practical tools.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    content: `
      <p class="lead text-lg text-slate-300 font-medium border-l-4 border-violet-500 pl-4 py-1 mb-6">
        The average small business owner works over 50 hours a week. Most of that time isn't spent growing the business — it's spent just keeping it alive.
      </p>

      <p class="mb-4"> According to research by the New York Enterprise Report, 33% of small business owners work more than 50 hours per week, and 25% clock more than 60. A separate study by The Alternative Board found that entrepreneurs spend nearly 68% of their time on day-to-day operations — answering emails, chasing invoices, managing schedules — and only 32% on actual growth and strategy.</p>

      <p class="mb-6">That's not a productivity problem. That's a systems problem. And right now, AI is quietly solving it for the businesses willing to pay attention.</p>

      <h2 class="text-2xl font-bold text-white tracking-tight mt-8 mb-4">The Problem</h2>

      <p class="mb-4">Running a small business has always meant wearing too many hats. You're the marketer, the accountant, the customer service rep, and the strategist — often all before lunch. Large companies solve this by hiring teams. You solve it by staying up until midnight.</p>

      <p class="mb-4">The gap between small businesses and large corporations used to come down to money and manpower. That gap is closing — faster than most people realize. According to the U.S. Chamber of Commerce's 2025 <em>Empowering Small Business</em> report, 58% of small businesses now use generative AI, up from just 40% in 2024, and more than double the adoption rate in 2023. The shift isn't gradual anymore. It's a sprint.</p>

      <p class="mb-6">The real problem isn't that small businesses lack resources. It's that most owners don't yet realize how much of their daily workload can be handed off — not to a new hire, but to an AI tool that costs a fraction of what a part-time employee would.</p>

      <h2 class="text-2xl font-bold text-white tracking-tight mt-8 mb-4">What's Actually Changing</h2>

      <p class="mb-4">To understand the impact, consider what this could look like in practice. A bakery owner starts using an AI writing tool to draft her weekly Instagram captions and promotional emails. What used to take two hours on a Sunday night now takes fifteen minutes. A freelance consultant uses AI to handle meeting summaries, client follow-ups, and scheduling — reclaiming several focused hours every week. A small e-commerce store deploys an AI chatbot for customer support, cutting response times from hours to seconds, without adding a single person to payroll.</p>

      <p class="mb-6">These aren't far-fetched scenarios. A 2025 Thryv survey of small business decision-makers found that two-thirds of owners who use AI say it takes meaningful pressure off themselves and their staff — and that businesses using AI tools report saving over 20 hours and between $500 to $2,000 per month on average.</p>

      <p class="mb-6">The businesses making these gains aren't necessarily the most well-funded or the most tech-savvy. They're simply the ones that started experimenting a little earlier than everyone else.</p>

      <h2 class="text-2xl font-bold text-white tracking-tight mt-8 mb-4">Where to Actually Start</h2>

      <p class="mb-4">You don't need to overhaul your entire operation. Pick one area, prove the value, then expand. Here's a practical roadmap:</p>

      <h3 class="text-xl font-semibold text-violet-300 mt-6 mb-2">1. Content and communication first.</h3>
      <p class="mb-4">This is where most small businesses get the fastest return. Tools like ChatGPT or Claude can draft emails, write social media posts, create product descriptions, and help handle customer responses. If you're spending more than a couple of hours a week on writing tasks, this alone is worth starting today.</p>

      <h3 class="text-xl font-semibold text-violet-300 mt-6 mb-2">2. Automate the repetitive stuff.</h3>
      <p class="mb-4">Tools like Zapier or Make connect your existing apps and eliminate manual busywork — automatically sending a welcome email when someone signs up, logging payments to a spreadsheet, or notifying your team when a new order comes in. No coding required, and most offer free plans to get started.</p>

      <h3 class="text-xl font-semibold text-violet-300 mt-6 mb-2">3. Let AI handle your front-line customer support.</h3>
      <p class="mb-4">Tools like Tidio or Freshdesk's AI features can answer common questions, collect customer details, and route complex issues to you. Your customers get faster responses. You get fewer interruptions. Both sides win.</p>

      <h3 class="text-xl font-semibold text-violet-300 mt-6 mb-2">4. Bring it into your finances and admin.</h3>
      <p class="mb-4">Accounting platforms like QuickBooks and Wave now include AI features that categorize expenses, surface unusual charges, and generate simple financial summaries. These feel like small improvements — but compounded over a year, they save meaningful time and reduce costly errors.</p>

      <h3 class="text-xl font-semibold text-violet-300 mt-6 mb-2">5. Use it to think more clearly.</h3>
      <p class="mb-4">This one is underrated. Asking an AI to help you break down customer feedback, stress-test a pricing decision, or summarize a long contract doesn't replace your judgment — it sharpens it. Think of it less like outsourcing and more like having a sharp, always-available thinking partner.</p>

      <p class="mb-6">The point isn't to remove the human element from your business. It's to free yourself up for the work that actually requires you — the relationships, the decisions, and the vision that no tool can replicate.</p>

      <h2 class="text-2xl font-bold text-white tracking-tight mt-8 mb-4">The Bottom Line</h2>

      <p class="mb-4">AI won't run your business for you. But for a small business owner stretched thin, it is the most practical and affordable way to reclaim time, reduce costs, and compete with companies that have far more resources.</p>

      <p class="mb-4">The U.S. Chamber of Commerce reports that 96% of small business owners plan to adopt emerging technologies including AI — which means this is no longer a question of <em>if</em>, but <em>when</em> and <em>how fast</em>. The businesses that figure out "how fast" first are the ones that will have the head start when everyone else catches up.</p>

      <p class="mb-6 font-medium">You don't need to be a tech expert to begin. You just need to start.</p>

      <hr class="border-slate-800 my-8" />

      <p class="italic text-slate-400">Yash is a writer covering AI, business, and technology. This is their first article — with many more to come.</p>
    `
  },
  {
    id: 2,
    slug: "future-of-digital-work",
    title: "The Future of Digital Work",
    author: "Editorial Team",
    category: "Productivity",
    date: "Coming Soon",
    read_time: "5 min read",
    excerpt: "A placeholder article for future content on digital productivity, remote work, and automation.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80",
    content: `
      <p class="lead text-lg text-slate-300 font-medium mb-6">The workspaces of the future are asynchronous, distributed, and AI-enabled.</p>
      <p class="mb-4">This is a placeholder article. Replace this content with your next blog post.</p>
      <p class="mb-4">As technology reshapes how and where we work, productivity tools will become more fluid and context-aware. What are the metrics that will define success in this new era? Look forward to articles discussing how modern teams operate without limits.</p>
      <hr class="border-slate-800 my-8" />
      <p class="italic text-slate-400">Written by the Editorial Team.</p>
    `
  },
  {
    id: 3,
    slug: "technology-for-creators",
    title: "Technology for Modern Creators",
    author: "Editorial Team",
    category: "Technology",
    date: "Coming Soon",
    read_time: "4 min read",
    excerpt: "A placeholder article for future content about tools, platforms, and creator workflows.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80",
    content: `
      <p class="lead text-lg text-slate-300 font-medium mb-6">Creators are the new enterprise. Equipped with software, a single individual can scale to millions.</p>
      <p class="mb-4">This is a placeholder article. Add your full article here.</p>
      <p class="mb-4">From multi-channel newsletters to custom streaming setups, technology is empowering creators like never before. Stay tuned for reviews and guides focusing on the ultimate technical stacks for individuals building their digital footprint.</p>
      <hr class="border-slate-800 my-8" />
      <p class="italic text-slate-400">Written by the Editorial Team.</p>
    `
  }
];

export const SERVICES: Service[] = [
  {
    id: 1,
    icon: "✦",
    title: "Content Strategy",
    description: "Editorial planning, content audits, and audience-first writing targeting high-relevance terms."
  },
  {
    id: 2,
    icon: "⚙",
    title: "AI Workflows",
    description: "Practical automation, agentic setups, and tool recommendations for small teams to reclaim hours."
  },
  {
    id: 3,
    icon: "🧭",
    title: "Product Narrative",
    description: "Positioning, messaging hierarchies, and developer-relations documentation that helps products stand out."
  }
];

export const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?auto=format&fit=crop&w=1400&q=80"
];
