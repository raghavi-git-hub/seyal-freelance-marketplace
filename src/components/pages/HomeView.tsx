"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Search,
  Sparkles,
  Code2,
  Palette,
  BrainCircuit,
  Smartphone,
  BarChart3,
  ShieldCheck,
  Zap,
  Star,
  CheckCircle2,
  Users,
  BriefcaseBusiness,
  Rocket,
} from "lucide-react";

const categories = [
  { name: "Web Development", detail: "Build powerful websites", icon: Code2, color: "text-blue-500", bg: "bg-blue-500/10" },
  { name: "UI/UX Design", detail: "Design beautiful experiences", icon: Palette, color: "text-purple-500", bg: "bg-purple-500/10" },
  { name: "AI & Automation", detail: "Build smarter workflows", icon: BrainCircuit, color: "text-indigo-500", bg: "bg-indigo-500/10" },
  { name: "Mobile Apps", detail: "Create mobile applications", icon: Smartphone, color: "text-pink-500", bg: "bg-pink-500/10" },
  { name: "Data Analytics", detail: "Turn data into insights", icon: BarChart3, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { name: "Digital Marketing", detail: "Grow your online presence", icon: Rocket, color: "text-orange-500", bg: "bg-orange-500/10" },
];

const steps = [
  { number: "01", title: "Post a project", description: "Share your project requirements in just a few minutes.", icon: BriefcaseBusiness },
  { number: "02", title: "Find your talent", description: "Discover skilled professionals for your next big idea.", icon: Users },
  { number: "03", title: "Get work done", description: "Collaborate, track progress and complete your project.", icon: CheckCircle2 },
];

const freelancers = [
  { name: "Marcus Chen", role: "Full Stack Developer", skills: ["React", "Next.js", "Node.js"], rating: "4.9", price: "$45/hr", initials: "MC", color: "bg-blue-500" },
  { name: "Hannah Lindqvist", role: "UI/UX Designer", skills: ["Figma", "Prototyping", "Design"], rating: "5.0", price: "$38/hr", initials: "HL", color: "bg-purple-500" },
  { name: "Devon Kim", role: "AI Engineer", skills: ["Python", "AI Agents", "Automation"], rating: "4.9", price: "$55/hr", initials: "DK", color: "bg-emerald-500" },
];

export function HomeView() {
  return (
    <main className="overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative px-5 pb-24 pt-20 sm:pt-28">
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[450px] w-[750px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[120px]" />

        <div className="mx-auto max-w-6xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/5 px-4 py-2 text-sm font-medium text-violet-500"
          >
            <Sparkles size={16} />
            The next generation freelance marketplace
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-[var(--fm-ink)] sm:text-6xl lg:text-7xl"
          >
            Great work starts with
            <span className="block bg-gradient-to-r from-violet-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              great connections.
            </span>
          </motion.h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[var(--fm-muted)] sm:text-lg">
            Discover exceptional talent, bring your ideas to life, and build something extraordinary with Seyal.
          </p>

          <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 rounded-2xl border border-[var(--fm-border)] bg-[var(--fm-card)] p-3 shadow-xl shadow-violet-500/5 sm:flex-row">
            <div className="flex flex-1 items-center gap-3 px-3">
              <Search className="text-[var(--fm-muted)]" size={21} />
              <input
                type="text"
                placeholder="What service are you looking for?"
                className="w-full bg-transparent py-3 text-sm text-[var(--fm-ink)] outline-none placeholder:text-[var(--fm-muted)]"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    window.location.href = `/projects?q=${encodeURIComponent(e.currentTarget.value)}`;
                  }
                }}
              />
            </div>
            <Link href="/projects" className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-7 py-4 text-sm font-semibold text-white transition hover:bg-violet-700">
              Explore Projects <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs text-[var(--fm-muted)]">
            <span>Popular:</span>
            {["Next.js", "AI Agents", "Figma", "React", "Python"].map((tag) => (
              <Link key={tag} href={`/projects?q=${encodeURIComponent(tag)}`} className="rounded-full border border-[var(--fm-border)] px-3 py-1.5 transition hover:border-violet-500 hover:text-violet-500">
                {tag}
              </Link>
            ))}
          </div>

          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-4 border-t border-[var(--fm-border)] pt-8">
            {[
              { value: "10K+", label: "Professionals" },
              { value: "5K+", label: "Projects" },
              { value: "98%", label: "Satisfaction" },
            ].map((stat) => (
              <div key={stat.label}>
                <h3 className="text-2xl font-bold text-[var(--fm-ink)] sm:text-3xl">{stat.value}</h3>
                <p className="mt-2 text-xs text-[var(--fm-muted)] sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-[var(--fm-card)]/50 px-5 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-500">Explore opportunities</p>
              <h2 className="text-3xl font-bold tracking-tight text-[var(--fm-ink)] sm:text-4xl">Find the right expertise.</h2>
              <p className="mt-3 text-[var(--fm-muted)]">Everything you need to turn ideas into reality.</p>
            </div>
            <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-500">
              View all projects <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.07 }}
                >
                  <Link href={`/projects?q=${encodeURIComponent(category.name)}`} className="group flex h-full items-center gap-5 rounded-2xl border border-[var(--fm-border)] bg-[var(--fm-card)] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl">
                    <div className={`rounded-xl p-4 ${category.bg} ${category.color}`}>
                      <Icon size={26} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-[var(--fm-ink)]">{category.name}</h3>
                      <p className="mt-1 text-sm text-[var(--fm-muted)]">{category.detail}</p>
                    </div>
                    <ArrowRight size={18} className="text-[var(--fm-muted)] transition group-hover:translate-x-1 group-hover:text-violet-500" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-5 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-500">Simple process</p>
            <h2 className="text-3xl font-bold text-[var(--fm-ink)] sm:text-4xl">From idea to done.</h2>
            <p className="mt-4 text-[var(--fm-muted)]">A simpler way to find talent and get meaningful work done.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-[var(--fm-border)] bg-[var(--fm-card)] p-8 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-violet-500/10 p-4 text-violet-500"><Icon size={25} /></div>
                    <span className="text-4xl font-bold text-[var(--fm-muted)]/25">{step.number}</span>
                  </div>
                  <h3 className="mt-7 text-xl font-bold text-[var(--fm-ink)]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--fm-muted)]">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED FREELANCERS */}
      <section className="bg-[var(--fm-card)]/50 px-5 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-500">Meet the experts</p>
              <h2 className="text-3xl font-bold text-[var(--fm-ink)] sm:text-4xl">Talent worth discovering.</h2>
              <p className="mt-3 text-[var(--fm-muted)]">Discover professionals ready for your next big idea.</p>
            </div>
            <Link href="/freelancer/profile" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-500">
              Explore talent <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {freelancers.map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl border border-[var(--fm-border)] bg-[var(--fm-card)] p-6 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-bold text-white ${person.color}`}>{person.initials}</div>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--fm-ink)]">
                    <Star size={15} className="fill-amber-400 text-amber-400" /> {person.rating}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-[var(--fm-ink)]">{person.name}</h3>
                <p className="mt-1 text-sm text-[var(--fm-muted)]">{person.role}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {person.skills.map((skill) => (
                    <span key={skill} className="rounded-full bg-[var(--fm-bg)] px-3 py-1.5 text-xs text-[var(--fm-muted)]">{skill}</span>
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[var(--fm-border)] pt-5">
                  <span className="text-sm font-bold text-[var(--fm-ink)]">{person.price}</span>
                  <Link href="/freelancer/profile" className="text-sm font-semibold text-violet-500 hover:underline">View profile</Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-6xl gap-8 rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 via-transparent to-blue-500/10 p-8 sm:p-12 md:grid-cols-2 md:items-center">
          <div>
            <div className="mb-5 inline-flex rounded-xl bg-violet-500/10 p-3 text-violet-500"><ShieldCheck size={27} /></div>
            <h2 className="text-3xl font-bold text-[var(--fm-ink)] sm:text-4xl">Work with confidence.</h2>
            <p className="mt-5 max-w-lg leading-8 text-[var(--fm-muted)]">
              Discover skilled professionals, collaborate with clarity and keep your projects moving forward.
            </p>
            <Link href="/register" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-700">
              Get started <ArrowRight size={17} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: ShieldCheck, title: "Trusted talent", desc: "Discover skilled professionals" },
              { icon: Zap, title: "Faster matching", desc: "Find the right fit quickly" },
              { icon: Users, title: "Easy teamwork", desc: "Collaborate with confidence" },
              { icon: CheckCircle2, title: "Clear progress", desc: "Keep projects organized" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-[var(--fm-border)] bg-[var(--fm-card)] p-5">
                  <Icon size={23} className="text-violet-500" />
                  <h3 className="mt-4 text-sm font-bold text-[var(--fm-ink)]">{item.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-[var(--fm-muted)]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-24 pt-8">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-r from-violet-700 via-purple-600 to-blue-600 px-7 py-16 text-center text-white sm:px-14">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <Sparkles size={28} />
          </div>
          <h2 className="text-3xl font-extrabold sm:text-5xl">
            Your next opportunity starts here.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-white/80">
            Join a growing community of clients and talented professionals building the future together.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/register" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-bold text-violet-700 transition hover:bg-white/90">
              Get Started <ArrowRight size={17} />
            </Link>
            <Link href="/freelancer/dashboard" className="inline-flex items-center justify-center rounded-xl border border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10">
              Join as Talent
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}