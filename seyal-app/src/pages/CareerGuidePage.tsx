import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Send, Sparkles } from "lucide-react";
import { AppShell } from "../components/AppShell";
import { CATEGORIES_DATA, type CategoryJob } from "../data/categoriesData";

interface GuideMsg {
  sender: "user" | "ai";
  text: string;
}

const KEYWORD_MAP: { keys: string[]; slug: string; nextSkill: string; tip: string }[] = [
  { keys: ["html", "css", "javascript", "react", "web"], slug: "programming-technology", nextSkill: "TypeScript or Tailwind CSS", tip: "Start at ₹450–₹800 for 1-page sites." },
  { keys: ["python", "sql", "excel", "data"], slug: "data-analytics", nextSkill: "Pandas & PowerBI", tip: "Charge ₹400–₹650 for data cleaning & charts." },
  { keys: ["figma", "photoshop", "canva", "logo", "ui", "ux", "design"], slug: "graphics-design", nextSkill: "Figma Auto Layout & Prototyping", tip: "Offer 3-tier packages starting at ₹400." },
  { keys: ["ai", "chatgpt", "prompt"], slug: "ai-services", nextSkill: "Prompt chaining & API basics", tip: "Price prompt packs at ₹400–₹700." },
  { keys: ["video", "editing", "animation"], slug: "video-animation", nextSkill: "Motion captions in After Effects", tip: "Charge ₹400–₹600 per 30s Reel." },
  { keys: ["writing", "content", "translation", "tamil", "english"], slug: "writing-translation", nextSkill: "SEO keyword formatting", tip: "Start at ₹350–₹500 per 500-word article." },
  { keys: ["seo", "instagram", "social media", "marketing"], slug: "digital-marketing", nextSkill: "Meta Ads Manager basics", tip: "Offer a ₹500 7-day content calendar." },
  { keys: ["music", "audio", "voice"], slug: "music-audio", nextSkill: "Noise reduction & mastering", tip: "Charge ₹400–₹600 for 10-min audio cleanup." },
  { keys: ["photo", "camera"], slug: "photography", nextSkill: "Lightroom batch color-grading", tip: "Price 10-photo edits at ₹450–₹600." },
];

export default function CareerGuidePage() {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [matchedSlugs, setMatchedSlugs] = useState<string[]>(["programming-technology"]);
  const [messages, setMessages] = useState<GuideMsg[]>([
    {
      sender: "ai",
      text: "Hi! Tell me your skills (e.g. \"I know HTML, CSS and a little Python\") or ask a question like \"how do I get my first job\" or \"how much should I charge\".",
    },
  ]);

  const buildReply = (raw: string, lastAiText: string): { text: string; slugs: string[] } => {
    const q = raw.toLowerCase();

    // Common Q&A
    if (q.includes("first job")) {
      return {
        text: "To get your first job:\n1. Complete your profile & upload 1–2 small sample projects.\n2. Filter Categories by 'No Experience Required'.\n3. Send a short, personalized 3-line proposal referencing the client's exact goal.",
        slugs: matchedSlugs,
      };
    }
    if (q.includes("proposal")) {
      return {
        text: "How to write a winning proposal:\n1. Greet the client and repeat their goal in 1 sentence.\n2. Share 1 relevant sample or skill.\n3. State your delivery time & price clearly.",
        slugs: matchedSlugs,
      };
    }
    if (q.includes("charge") || q.includes("price") || q.includes("pricing")) {
      return {
        text: "Beginner Pricing Tip: Start with small-budget projects (₹350–₹600) to earn your first 2–3 reviews, then raise your hourly rate by 25%.",
        slugs: matchedSlugs,
      };
    }
    if (q.includes("portfolio")) {
      return {
        text: "How to build a portfolio with zero clients: Create 2 realistic sample projects (e.g. a Bakery Landing Page or Logo Pack) and upload screenshots + links.",
        slugs: matchedSlugs,
      };
    }
    if (q.includes("scam")) {
      return {
        text: "How to spot a scam: Never pay an advance fee, never share OTPs/bank details, and always keep payments inside seyal. escrow. Visit Safe Zone to report suspicious users.",
        slugs: matchedSlugs,
      };
    }

    // Skill keyword matching
    const hits = KEYWORD_MAP.filter((m) => m.keys.some((k) => q.includes(k)));
    if (hits.length > 0) {
      const slugs = hits.map((h) => h.slug);
      const cats = slugs
        .map((s) => CATEGORIES_DATA.find((c) => c.slug === s)?.name)
        .filter(Boolean)
        .join(", ");
      const projects = slugs
        .flatMap((s) => CATEGORIES_DATA.find((c) => c.slug === s)?.jobs.slice(0, 1) || [])
        .slice(0, 2)
        .map((j) => `• ${j.title} (₹${j.budget})`)
        .join("\n");

      const text = `Matching Categories: ${cats}\n\nSuggested Beginner Projects:\n${projects}\n\nNext Skill to Learn: ${hits[0].nextSkill}\nPricing Tip: ${hits[0].tip}`;
      return { text, slugs };
    }

    const fallback1 = "Tell me 2 or 3 skills you have (like HTML, Python, Figma, Canva, or Excel) and I'll match you with beginner projects!";
    const fallback2 = "Could you share what kind of work you enjoy—design, coding, writing, data, or video?";
    return {
      text: lastAiText === fallback1 ? fallback2 : fallback1,
      slugs: matchedSlugs,
    };
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || typing) return;
    const userText = input.trim();
    const lastAi = [...messages].reverse().find((m) => m.sender === "ai")?.text || "";

    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const { text, slugs } = buildReply(userText, lastAi);
      setMatchedSlugs(slugs);
      setMessages((prev) => [...prev, { sender: "ai", text }]);
      setTyping(false);
    }, 450);
  };

  const recommended: { slug: string; job: CategoryJob }[] = matchedSlugs
    .flatMap((slug) => {
      const cat = CATEGORIES_DATA.find((c) => c.slug === slug);
      return (cat?.jobs.slice(0, 2) || []).map((job) => ({ slug, job }));
    })
    .slice(0, 4);

  return (
    <AppShell title="AI Freelance Career Guide">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="flex h-[540px] flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-8">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <h2 className="text-sm font-bold">Career Guide Chat</h2>
          </div>

          <div className="my-4 flex-1 space-y-3 overflow-y-auto pr-1">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-xs ${
                    m.sender === "user"
                      ? "bg-amber-500 text-white"
                      : "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="text-xs italic text-slate-400">AI Career Guide is typing...</div>
            )}
          </div>

          <form onSubmit={handleSend} className="flex gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Ask anything or list skills (e.g. "HTML, CSS, Python")...'
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
            <button
              type="submit"
              className="rounded-xl bg-amber-500 px-4 py-2.5 text-white hover:bg-amber-600"
              aria-label="Send"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          <h3 className="text-sm font-bold">Recommended Jobs</h3>
          <div className="mt-4 space-y-3">
            {recommended.map(({ slug, job }) => (
              <button
                key={job.id}
                type="button"
                onClick={() => navigate(`/categories/${slug}`)}
                className="w-full rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-left transition hover:border-amber-400 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <span className="inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                  Beginner-Friendly
                </span>
                <p className="mt-1.5 text-xs font-bold text-slate-900 dark:text-white">{job.title}</p>
                <p className="text-[11px] text-slate-500">
                  Budget: ₹{job.budget} · {job.deadline}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
