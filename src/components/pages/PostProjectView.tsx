"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import {
  AnimatedProgressBar,
  Badge,
  Button,
  Card,
  Input,
  PageTransition,
  Textarea,
  useToast,
} from "@/components/ui";
import { EASE_OUT } from "@/components/ui/MotionPrimitives";

const STEPS = [
  { id: 1, label: "Details" },
  { id: 2, label: "Skills" },
  { id: 3, label: "Budget" },
  { id: 4, label: "Review" },
];

const SUGGESTED_SKILLS = [
  "Next.js",
  "TypeScript",
  "React",
  "Figma",
  "Design Systems",
  "Stripe API",
  "Python",
  "OpenAI / LLMs",
  "PostgreSQL",
  "Tailwind CSS",
  "SwiftUI",
  "Framer Motion",
];

const CONFETTI = Array.from({ length: 24 }).map((_, i) => ({
  id: i,
  x: ((i % 8) - 3.5) * 65 + (i % 3) * 14,
  y: -120 - (i % 5) * 38,
  rot: (i % 2 === 0 ? 1 : -1) * (120 + i * 24),
  color: ["#7C3AED", "#3B82F6", "#22D3EE", "#10B981", "#F59E0B", "#EC4899"][i % 6],
}));

export function PostProjectView() {
  const { pushToast } = useToast();
  const [step, setStep] = useState(1);
  const [published, setPublished] = useState(false);
  const [title, setTitle] = useState("AI-Powered SaaS Analytics Dashboard");
  const [category, setCategory] = useState("Web & Full-Stack");
  const [description, setDescription] = useState(
    "We need a senior full-stack engineer and UI designer to ship a real-time analytics console with Next.js, Tailwind CSS, and animated charts."
  );
  const [skills, setSkills] = useState<string[]>(["Next.js", "TypeScript", "Figma", "Tailwind CSS"]);
  const [customSkill, setCustomSkill] = useState("");
  const [experience, setExperience] = useState<"Intermediate" | "Senior" | "Expert">("Senior");
  const [budgetType, setBudgetType] = useState<"Fixed" | "Hourly">("Fixed");
  const [budget, setBudget] = useState("10000");
  const [timeline, setTimeline] = useState("4 weeks");
  const [error, setError] = useState<string | null>(null);

  const progress = Math.round((step / STEPS.length) * 100);

  const toggleSkill = (sk: string) => {
    setSkills((prev) => (prev.includes(sk) ? prev.filter((s) => s !== sk) : [...prev, sk]));
  };

  const addCustomSkill = () => {
    const val = customSkill.trim();
    if (!val || skills.includes(val)) return;
    setSkills((prev) => [...prev, val]);
    setCustomSkill("");
  };

  const next = () => {
    setError(null);
    if (step === 1 && (title.trim().length < 5 || description.trim().length < 20)) {
      setError("Please add a descriptive project title (5+ chars) and brief (20+ chars).");
      return;
    }
    if (step === 2 && skills.length < 2) {
      setError("Select at least 2 core skills so we can match qualified talent.");
      return;
    }
    if (step === 3 && (!budget || Number(budget) < 200)) {
      setError("Please enter a realistic budget of at least $200.");
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const publish = () => {
    setPublished(true);
    pushToast("Project published live!", {
      description: "Matched freelancers are being notified now.",
      type: "success",
    });
  };

  if (published) {
    return (
      <PageTransition className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
        <div className="glass-card relative overflow-hidden rounded-3xl p-10 text-center">
          {/* Confetti Burst */}
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2">
            {CONFETTI.map((c) => (
              <motion.span
                key={c.id}
                initial={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 0.4 }}
                animate={{ opacity: 0, x: c.x, y: c.y, rotate: c.rot, scale: 1.15 }}
                transition={{ duration: 1.45, ease: EASE_OUT }}
                className="absolute h-2.5 w-2.5 rounded-sm"
                style={{ backgroundColor: c.color }}
              />
            ))}
          </div>

          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-400 text-white shadow-[0_0_32px_rgba(16,185,129,0.55)]"
          >
            <CheckCircle2 className="h-9 w-9" />
          </motion.div>
          <h1 className="font-display text-3xl font-extrabold text-[var(--fm-ink)]">
            Your project is <span className="gradient-text">live!</span>
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-[var(--fm-muted)]">
            “{title}” is now visible to 428 matched specialists. Expect your first qualified proposals in under an hour.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/client/dashboard">
              <Button>Go to Client Dashboard</Button>
            </Link>
            <Button
              variant="secondary"
              onClick={() => {
                setPublished(false);
                setStep(1);
              }}
            >
              Post Another Project
            </Button>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Badge variant="violet" icon={<Sparkles className="h-3 w-3" />}>
            Smart Brief Wizard
          </Badge>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[var(--fm-ink)]">
            Post a <span className="gradient-text">new project</span>
          </h1>
        </div>
        <Link href="/client/dashboard">
          <Button variant="ghost" size="sm">
            Save & Exit
          </Button>
        </Link>
      </div>

      {/* Stepper + Animated Progress Bar */}
      <Card padding="md" className="mb-7 space-y-4">
        <div className="grid grid-cols-4 gap-2">
          {STEPS.map((st) => {
            const done = step > st.id;
            const active = step === st.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => st.id <= step && setStep(st.id)}
                className="flex cursor-pointer items-center gap-2 text-left"
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition ${
                    done
                      ? "bg-emerald-500 text-white"
                      : active
                      ? "bg-gradient-to-br from-violet-600 to-cyan-400 text-white shadow-[0_0_16px_rgba(124,58,237,0.5)]"
                      : "border border-[var(--fm-border)] bg-slate-500/10 text-[var(--fm-muted)]"
                  }`}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : st.id}
                </span>
                <span
                  className={`hidden text-xs font-semibold sm:inline ${
                    active ? "text-[var(--fm-ink)]" : done ? "text-emerald-400" : "text-[var(--fm-muted)]"
                  }`}
                >
                  {st.label}
                </span>
              </button>
            );
          })}
        </div>
        <AnimatedProgressBar value={progress} valueLabel={`Step ${step} of 4 · ${progress}%`} />
      </Card>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card padding="lg" className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="space-y-5"
            >
              {step === 1 && (
                <>
                  <h2 className="font-display text-xl font-bold text-[var(--fm-ink)]">Project Details</h2>
                  <Input
                    label="Project Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Fintech Mobile App Redesign"
                  />
                  <div className="space-y-1.5">
                    <label htmlFor="category" className="block text-xs font-semibold text-[var(--fm-ink-soft)]">
                      Category
                    </label>
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="h-11 w-full rounded-xl border border-[var(--fm-border)] bg-[var(--fm-input)] px-3.5 text-sm text-[var(--fm-ink)] focus:border-violet-500 focus:outline-none"
                    >
                      <option>Web & Full-Stack</option>
                      <option>UI/UX & Product Design</option>
                      <option>AI & Machine Learning</option>
                      <option>Mobile Apps</option>
                      <option>Data & Analytics</option>
                      <option>Content & Copywriting</option>
                    </select>
                  </div>
                  <Textarea
                    label="Project Description & Deliverables"
                    rows={5}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Outline goals, tech stack, key deliverables, and success metrics..."
                  />
                </>
              )}

              {step === 2 && (
                <>
                  <h2 className="font-display text-xl font-bold text-[var(--fm-ink)]">Skills & Experience</h2>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[var(--fm-ink-soft)]">Selected Skills ({skills.length})</p>
                    <div className="flex min-h-[52px] flex-wrap gap-2 rounded-2xl border border-violet-500/40 bg-slate-500/5 p-3">
                      {skills.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => toggleSkill(s)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-violet-500/40 bg-violet-500/20 px-3 py-1 text-xs font-semibold text-violet-200 [data-theme=light]_&:text-violet-800"
                        >
                          {s} <X className="h-3 w-3" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Input
                      value={customSkill}
                      onChange={(e) => setCustomSkill(e.target.value)}
                      placeholder="Add custom skill (e.g. GraphQL)"
                      onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addCustomSkill())}
                    />
                    <Button variant="secondary" onClick={addCustomSkill} leftIcon={<Plus className="h-4 w-4" />}>
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED_SKILLS.filter((s) => !skills.includes(s)).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => toggleSkill(s)}
                        className="cursor-pointer rounded-full border border-[var(--fm-border)] bg-slate-500/8 px-3 py-1 text-xs font-medium text-[var(--fm-ink-soft)] hover:border-cyan-400/50 hover:text-[var(--fm-ink)]"
                      >
                        + {s}
                      </button>
                    ))}
                  </div>
                  <div className="space-y-2 pt-2">
                    <p className="text-xs font-semibold text-[var(--fm-ink-soft)]">Experience Level</p>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {(["Intermediate", "Senior", "Expert"] as const).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setExperience(lvl)}
                          className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                            experience === lvl
                              ? "border-violet-500 bg-violet-500/15 text-[var(--fm-ink)]"
                              : "border-[var(--fm-border)] bg-slate-500/5 text-[var(--fm-muted)] hover:border-violet-500/40"
                          }`}
                        >
                          <p className="text-sm font-bold">{lvl}</p>
                          <p className="mt-0.5 text-[11px] opacity-80">
                            {lvl === "Intermediate" ? "2–4 yrs" : lvl === "Senior" ? "5+ yrs" : "Staff / Principal"}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h2 className="font-display text-xl font-bold text-[var(--fm-ink)]">Budget & Timeline</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {(["Fixed", "Hourly"] as const).map((bt) => (
                      <button
                        key={bt}
                        type="button"
                        onClick={() => setBudgetType(bt)}
                        className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                          budgetType === bt
                            ? "border-cyan-400 bg-cyan-500/10 text-[var(--fm-ink)]"
                            : "border-[var(--fm-border)] bg-slate-500/5 text-[var(--fm-muted)]"
                        }`}
                      >
                        <p className="text-sm font-bold">{bt} Price</p>
                        <p className="mt-0.5 text-xs opacity-80">
                          {bt === "Fixed" ? "Milestone escrow payouts" : "Weekly tracked hours"}
                        </p>
                      </button>
                    ))}
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label={budgetType === "Fixed" ? "Total Budget (USD)" : "Max Hourly Rate (USD)"}
                      type="number"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                    />
                    <div className="space-y-1.5">
                      <label htmlFor="timeline" className="block text-xs font-semibold text-[var(--fm-ink-soft)]">
                        Target Timeline
                      </label>
                      <select
                        id="timeline"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="h-11 w-full rounded-xl border border-[var(--fm-border)] bg-[var(--fm-input)] px-3.5 text-sm text-[var(--fm-ink)] focus:border-violet-500 focus:outline-none"
                      >
                        <option>2 weeks</option>
                        <option>4 weeks</option>
                        <option>6 weeks</option>
                        <option>3+ months</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              {step === 4 && (
                <>
                  <h2 className="font-display text-xl font-bold text-[var(--fm-ink)]">Review & Publish</h2>
                  <div className="space-y-4 rounded-2xl border border-[var(--fm-border)] bg-slate-500/5 p-5 text-sm">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fm-muted)]">Title</p>
                      <p className="mt-0.5 font-bold text-[var(--fm-ink)]">{title}</p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fm-muted)]">Brief</p>
                      <p className="mt-0.5 text-[var(--fm-ink-soft)]">{description}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {skills.map((s) => (
                        <Badge key={s} variant="violet">
                          {s}
                        </Badge>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-4 border-t border-[var(--fm-border)] pt-4">
                      <div>
                        <p className="text-[11px] text-[var(--fm-muted)]">Budget</p>
                        <p className="font-bold text-emerald-400">
                          ${Number(budget || 0).toLocaleString()} {budgetType === "Hourly" ? "/hr" : ""}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-[var(--fm-muted)]">Level</p>
                        <p className="font-bold text-[var(--fm-ink)]">{experience}</p>
                      </div>
                      <div>
                        <p className="text-[11px] text-[var(--fm-muted)]">Timeline</p>
                        <p className="font-bold text-[var(--fm-ink)]">{timeline}</p>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {error && (
                <p className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-400">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-between border-t border-[var(--fm-border)] pt-5">
                <Button
                  variant="secondary"
                  disabled={step === 1}
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  leftIcon={<ArrowLeft className="h-4 w-4" />}
                >
                  Back
                </Button>
                {step < 4 ? (
                  <Button onClick={next} rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Continue
                  </Button>
                ) : (
                  <Button onClick={publish} leftIcon={<Sparkles className="h-4 w-4" />}>
                    Publish Project
                  </Button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </Card>

        {/* Live Summary Rail */}
        <Card padding="lg" className="h-fit space-y-4 lg:col-span-4">
          <h3 className="font-display text-base font-bold text-[var(--fm-ink)]">Live Estimate</h3>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between">
              <span className="text-[var(--fm-muted)]">Matched Specialists</span>
              <span className="font-bold text-cyan-400">428 online</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--fm-muted)]">Expected First Bid</span>
              <span className="font-bold text-[var(--fm-ink)]">~42 minutes</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--fm-muted)]">Marketplace Fee</span>
              <span className="font-bold text-emerald-400">$0 to post</span>
            </div>
          </div>
          <div className="rounded-2xl border border-violet-500/25 bg-violet-500/10 p-4 text-xs leading-relaxed text-[var(--fm-ink-soft)]">
            <p className="mb-1 font-bold text-[var(--fm-ink)]">Pro Tip</p>
            Briefs with 3–6 specific skills and clear deliverables receive 2.4× higher-quality bids in the first hour.
          </div>
        </Card>
      </div>
    </PageTransition>
  );
}
