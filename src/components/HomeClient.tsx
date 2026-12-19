"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Filter,
  LayoutGrid,
  MapPin,
  Megaphone,
  Palette,
  PenTool,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Video,
} from "lucide-react";
import {
  ExplainerVideoPlayer,
  type VideoChapter,
} from "@/components/ExplainerVideoPlayer";
import { AREAS_AND_LOCATIONS } from "@/lib/seed-data";
import type { ExperienceTier } from "@/lib/seyal-types";
import { useSeyal } from "./SeyalProvider";
import { StarRating } from "./StarRating";

const HERO_OVERVIEW_CHAPTERS: VideoChapter[] = [
  {
    timeSec: 0,
    badge: "HOW SEYAL WORKS",
    title: "Freelancing & Client Work",
    narration:
      "Clients with real project goals connect directly with verified freelancers—clear pricing, direct communication, and zero unnecessary layers.",
  },
  {
    timeSec: 4,
    badge: "STEP 01 • CLIENTS",
    title: "Voice Search & Briefs",
    narration:
      "Clients speak or type their project needs, filter by city and experience tier, and discover top-rated talent matched to their budget.",
  },
  {
    timeSec: 8,
    badge: "STEP 02 • FREELANCERS",
    title: "Skill Quiz & Intro Pitch",
    narration:
      "Freelancers showcase work through intro reels, set 3-tier fixed packages, and pass a 10-question assessment to earn a verified star rating.",
  },
  {
    timeSec: 12,
    badge: "STEP 03 • DELIVERY",
    title: "Direct Chat & Escrow",
    narration:
      "Both sides collaborate inside Direct Chat, fund safe milestones via UPI or Card, and release payouts cleanly when work is delivered.",
  },
];

const CRAFT_TILES = [
  {
    id: "All",
    label: "All Talent",
    icon: LayoutGrid,
  },
  {
    id: "UI/UX & Product Design",
    label: "Design & Creative",
    icon: Palette,
  },
  {
    id: "Frontend Development",
    label: "Development",
    icon: Code2,
  },
  {
    id: "Backend & Databases",
    label: "Backend & APIs",
    icon: PenTool,
  },
  {
    id: "AI & Automation",
    label: "AI & Data",
    icon: Megaphone,
  },
  {
    id: "Video",
    label: "Intro Video Pitch",
    icon: Video,
  },
];

export function HomeClient() {
  const { freelancers, isPreviewAccount } = useSeyal();

  const [heroSearch, setHeroSearch] = useState("");
  const [selectedCraft, setSelectedCraft] = useState<string>("All");
  const [draftTiers, setDraftTiers] = useState<ExperienceTier[]>([]);
  const [draftAreas, setDraftAreas] = useState<string[]>([]);
  const [appliedTiers, setAppliedTiers] = useState<ExperienceTier[]>([]);
  const [appliedAreas, setAppliedAreas] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"rating" | "price">("rating");

  const withPreview = (path: string) =>
    isPreviewAccount
      ? `${path}${path.includes("?") ? "&" : "?"}account=preview`
      : path;

  const toggleDraftTier = (tier: ExperienceTier) => {
    setDraftTiers((prev) =>
      prev.includes(tier) ? prev.filter((t) => t !== tier) : [...prev, tier]
    );
  };

  const toggleDraftArea = (area: string) => {
    setDraftAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    );
  };

  const handleApplyFilter = () => {
    setAppliedTiers(draftTiers);
    setAppliedAreas(draftAreas);
  };

  const handleClearFilter = () => {
    setHeroSearch("");
    setSelectedCraft("All");
    setDraftTiers([]);
    setDraftAreas([]);
    setAppliedTiers([]);
    setAppliedAreas([]);
  };

  const filteredFreelancers = useMemo(() => {
    const q = heroSearch.trim().toLowerCase();
    return [...freelancers]
      .filter((fl) => {
        if (selectedCraft !== "All" && selectedCraft !== "Video") {
          const matchesCraft = fl.areasOfInterest.some((a) =>
            a.toLowerCase().includes(selectedCraft.toLowerCase())
          );
          if (!matchesCraft) return false;
        }
        if (appliedTiers.length > 0 && !appliedTiers.includes(fl.tier)) {
          return false;
        }
        if (appliedAreas.length > 0 && !appliedAreas.includes(fl.location)) {
          return false;
        }
        if (q) {
          const matchesText =
            fl.name.toLowerCase().includes(q) ||
            fl.headline.toLowerCase().includes(q) ||
            fl.location.toLowerCase().includes(q) ||
            fl.skills.some((s) => s.toLowerCase().includes(q));
          if (!matchesText) return false;
        }
        return true;
      })
      .sort((a, b) =>
        sortBy === "price"
          ? a.minProjectPrice - b.minProjectPrice
          : b.starRating - a.starRating
      );
  }, [
    freelancers,
    selectedCraft,
    appliedTiers,
    appliedAreas,
    heroSearch,
    sortBy,
  ]);

  return (
    <main>
      {/* SECTION 1: Modern Marketplace Hero + Freelancing & Client Explainer Video */}
      <section className="mx-auto max-w-6xl px-4 pt-8 pb-6 sm:px-6 lg:px-8">
        <div className="seyal-card grid overflow-hidden lg:grid-cols-12">
          {/* Left Hero Copy & Search */}
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--seyal-border)] bg-[var(--seyal-panel)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--seyal-accent-text)]">
              <Sparkles className="h-3 w-3" />
              Direct Client &amp; Freelancer Workspace
            </span>

            <h1 className="font-display mt-4 text-3xl font-bold leading-tight text-[var(--seyal-ink)] sm:text-5xl">
              Hire verified talent.{" "}
              <span className="text-[var(--seyal-primary)]">
                Ship work directly.
              </span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--seyal-muted)] sm:text-base">
              Clients post projects or search by voice. Freelancers prove skills
              with a 10-question assessment, pitch via personal video, and apply
              directly to jobs.
            </p>

            {/* Modern Rounded Search Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                document
                  .getElementById("explore-talent")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="seyal-input mt-6 flex items-center p-1.5"
            >
              <Search className="ml-3 h-4 w-4 shrink-0 text-[var(--seyal-muted)]" />
              <input
                type="text"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder="Search skill, role, or city (e.g., React, Chennai)"
                aria-label="Search freelance talent or skills"
                className="w-full bg-transparent px-3 py-2 text-sm text-[var(--seyal-ink)] placeholder:text-[var(--seyal-muted)]/65 focus:outline-none"
              />
              <button
                type="submit"
                className="seyal-btn-primary shrink-0 px-5 py-2.5 text-xs font-bold transition"
              >
                Search
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[var(--seyal-muted)]">
              <span>Popular:</span>
              {["React", "Python", "Figma", "Chennai"].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setHeroSearch(term);
                    document
                      .getElementById("explore-talent")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="rounded-full border border-[var(--seyal-border)] bg-[var(--seyal-bg)] px-2.5 py-0.5 font-semibold text-[var(--seyal-ink)] hover:border-[var(--seyal-primary)]"
                >
                  {term}
                </button>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5">
              <Link
                href={withPreview("/client/dashboard")}
                className="seyal-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold transition"
              >
                Hire as Client (Voice Search)
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={withPreview(
                  isPreviewAccount
                    ? "/freelancer/dashboard"
                    : "/freelancer/onboarding"
                )}
                className="seyal-btn-accent inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold transition"
              >
                {isPreviewAccount
                  ? "Freelancer Dashboard"
                  : "Freelancer Setup & Quiz"}
              </Link>
              <Link
                href={withPreview("/jobs")}
                className="rounded-xl border border-[var(--seyal-border)] bg-[var(--seyal-bg)] px-4 py-2.5 text-xs font-bold text-[var(--seyal-ink)] transition hover:border-[var(--seyal-primary)]"
              >
                Browse Posted Jobs
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[var(--seyal-border)] pt-3 text-xs">
              <span className="font-bold uppercase tracking-wider text-[var(--seyal-muted)]">
                Video Guides:
              </span>
              <Link
                href={withPreview("/client/guide")}
                className="font-bold text-[var(--seyal-primary)] hover:underline"
              >
                Client Dashboard Guide &rarr;
              </Link>
              <Link
                href={withPreview("/freelancer/guide")}
                className="font-bold text-[var(--seyal-accent-text)] hover:underline"
              >
                Freelancer Dashboard Guide &rarr;
              </Link>
            </div>
          </div>

          {/* Right Gradient Showcase & Explainer Video */}
          <div
            className="relative flex flex-col justify-center p-5 sm:p-7 lg:col-span-6"
            style={{ background: "var(--seyal-hero-right)" }}
          >
            <div className="relative z-10 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-slate-900 shadow-xs">
                  <Video className="h-3.5 w-3.5 text-indigo-600" />
                  Watch: How Freelancing &amp; Client Work Connects
                </span>
                <span className="rounded-full bg-black/30 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
                  16s Overview
                </span>
              </div>

              <ExplainerVideoPlayer
                src="/videos/seyal-overview.webm"
                poster="/images/video/collab-studio.jpg"
                title="Explainer video showing how freelancing and client work flow on SEYAL"
                chapters={HERO_OVERVIEW_CHAPTERS}
                variant="hero"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Category Filter Pills (Modern Minimal Strip) */}
      <section className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-[var(--seyal-ink)]">
            Browse by specialty
          </h2>
          <div className="flex flex-wrap gap-2">
            {CRAFT_TILES.map((tile) => {
              const Icon = tile.icon;
              const isSelected = selectedCraft === tile.id;
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => {
                    setSelectedCraft(tile.id);
                    document
                      .getElementById("explore-talent")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition ${
                    isSelected
                      ? "border-[var(--seyal-primary)] bg-[var(--seyal-primary)] text-[var(--seyal-primary-ink)] shadow-xs"
                      : "border-[var(--seyal-border)] bg-[var(--seyal-card)] text-[var(--seyal-ink)] hover:border-[var(--seyal-primary)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tile.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: Explore Talent & Projects (Sidebar Filters + 2-Col Modern Grid) */}
      <section
        id="explore-talent"
        className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--seyal-border)] pb-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[var(--seyal-ink)] sm:text-3xl">
              Explore top-rated freelancers
            </h2>
            <p className="mt-0.5 text-xs font-medium text-[var(--seyal-muted)]">
              {filteredFreelancers.length} skill-assessed freelancers available
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="home-sort"
              className="text-xs font-semibold text-[var(--seyal-muted)]"
            >
              Sort by:
            </label>
            <select
              id="home-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "rating" | "price")}
              className="seyal-input px-3 py-1.5 text-xs font-bold"
            >
              <option value="rating">Top rated ★</option>
              <option value="price">Lowest starting price</option>
            </select>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Modern Filter Panel */}
          <aside className="seyal-panel p-5 lg:col-span-3">
            <div className="flex items-center justify-between border-b border-[var(--seyal-border)] pb-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--seyal-ink)]">
                <Filter className="h-3.5 w-3.5 text-[var(--seyal-primary)]" />
                Filters
              </span>
              <button
                type="button"
                onClick={handleClearFilter}
                className="text-xs font-bold text-[var(--seyal-accent-text)] hover:underline"
              >
                Reset
              </button>
            </div>

            <div className="mt-4 space-y-5">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--seyal-ink)]">
                  Experience level
                </h3>
                <div className="mt-2.5 space-y-2 text-xs font-medium text-[var(--seyal-ink)]">
                  {(
                    [
                      ["college-student", "College Student"],
                      ["fresher", "Fresher (Graduated)"],
                      ["experienced", "Experienced"],
                    ] as Array<[ExperienceTier, string]>
                  ).map(([tierKey, label]) => (
                    <label
                      key={tierKey}
                      className="flex cursor-pointer items-center gap-2"
                    >
                      <input
                        type="checkbox"
                        checked={draftTiers.includes(tierKey)}
                        onChange={() => toggleDraftTier(tierKey)}
                        className="h-4 w-4 rounded accent-[var(--seyal-primary)]"
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-[var(--seyal-border)] pt-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--seyal-ink)]">
                  Location / Area
                </h3>
                <div className="mt-2.5 space-y-2 text-xs font-medium text-[var(--seyal-ink)]">
                  {AREAS_AND_LOCATIONS.map((area) => (
                    <label
                      key={area}
                      className="flex cursor-pointer items-center gap-2"
                    >
                      <input
                        type="checkbox"
                        checked={draftAreas.includes(area)}
                        onChange={() => toggleDraftArea(area)}
                        className="h-4 w-4 rounded accent-[var(--seyal-primary)]"
                      />
                      <span>{area}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Distinct Apply Filter & Clear Filter Navigation Buttons */}
              <div className="grid grid-cols-2 gap-2 border-t border-[var(--seyal-border)] pt-4">
                <button
                  type="button"
                  onClick={handleApplyFilter}
                  className="btn-apply-filter inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-bold"
                >
                  <Filter className="h-3 w-3" />
                  Apply Filter
                </button>
                <button
                  type="button"
                  onClick={handleClearFilter}
                  className="btn-clear-filter inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-bold"
                >
                  <RotateCcw className="h-3 w-3" />
                  Clear Filter
                </button>
              </div>
            </div>
          </aside>

          {/* Right 2-Column Modern Freelancer Cards */}
          <div className="lg:col-span-9">
            {filteredFreelancers.length === 0 ? (
              <div className="seyal-card p-10 text-center">
                <p className="font-display text-lg font-bold text-[var(--seyal-ink)]">
                  No freelancers match those filters
                </p>
                <button
                  type="button"
                  onClick={handleClearFilter}
                  className="btn-clear-filter mt-3 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Clear Filter
                </button>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {filteredFreelancers.map((fl) => (
                  <article
                    key={fl.id}
                    className="seyal-card flex flex-col justify-between p-5 transition hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--seyal-primary)] font-display text-xs font-bold text-[var(--seyal-primary-ink)]">
                            {fl.name.slice(0, 2).toUpperCase()}
                          </span>
                          <div>
                            <p className="text-sm font-bold text-[var(--seyal-ink)]">
                              {fl.name}
                            </p>
                            <p className="inline-flex items-center gap-1 text-[11px] text-[var(--seyal-muted)]">
                              <MapPin className="h-3 w-3 text-[var(--seyal-accent)]" />
                              {fl.location} &bull; {fl.tierLabel}
                            </p>
                          </div>
                        </div>

                        <span className="rounded-full bg-[var(--seyal-sage)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--seyal-sage-text)]">
                          {fl.starRating >= 4.5 ? "Top Rated" : "Verified"}
                        </span>
                      </div>

                      <h3 className="font-display mt-4 text-base font-bold leading-snug text-[var(--seyal-ink)]">
                        {fl.headline}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--seyal-muted)]">
                        {fl.bio}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {fl.skills.slice(0, 3).map((sk) => (
                          <span
                            key={sk}
                            className="rounded-full border border-[var(--seyal-border)] bg-[var(--seyal-bg)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--seyal-ink)]"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex items-end justify-between border-t border-[var(--seyal-border)] pt-4">
                      <div>
                        <StarRating
                          rating={fl.starRating}
                          scoreOutOf10={fl.assessmentScore}
                        />
                        <p className="font-mono-num mt-1 text-xs font-bold text-[var(--seyal-ink)]">
                          From ₹{fl.minProjectPrice.toLocaleString("en-IN")}
                          <span className="font-sans font-normal text-[var(--seyal-muted)]">
                            {" "}
                            &bull; 3 packages
                          </span>
                        </p>
                      </div>

                      <Link
                        href={withPreview(`/freelancer/profile?id=${fl.id}`)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[var(--seyal-panel)] px-3 py-1.5 text-xs font-bold text-[var(--seyal-primary)] hover:opacity-90"
                      >
                        <Play className="h-3 w-3 fill-current" />
                        View profile
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 4: Three Experience Tiers */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "College Students",
              desc: "Ideal for focused UI tasks like login pages & quick fixes.",
            },
            {
              title: "Freshers (Graduated)",
              desc: "Verified 10-point skill ratings, personal pitch reel & 3-tier gigs.",
            },
            {
              title: "Experienced Talent",
              desc: "Proven client delivery, direct chat & milestone escrow.",
            },
          ].map((item) => (
            <div key={item.title} className="seyal-panel flex items-start gap-3 p-5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--seyal-accent)]" />
              <div>
                <h3 className="text-sm font-bold text-[var(--seyal-ink)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--seyal-muted)]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
