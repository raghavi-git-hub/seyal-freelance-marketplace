import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, LayoutGrid, List, Mic, Sparkles } from "lucide-react";
import { AppShell } from "../components/AppShell";
import { Avatar, Chip, StarRating } from "../components/ui";
import { useApp } from "../context/AppContext";
import { FREELANCERS, type FreelancerCategory } from "../data/mockData";

const SAMPLE_TRANSCRIPT =
  "my budget is 500 i need only login page i want freelancers within this area";

export default function ClientVoiceSearchPage() {
  const { savedFreelancers, toggleSavedFreelancer } = useApp();
  const navigate = useNavigate();

  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState(SAMPLE_TRANSCRIPT);
  const [confirmed, setConfirmed] = useState(true);

  // Editable extracted fields
  const [projectType, setProjectType] = useState("Login Page");
  const [budgetMax, setBudgetMax] = useState(500);
  const [locationFilter, setLocationFilter] = useState("Bengaluru");
  const [skillsFilter, setSkillsFilter] = useState<string[]>(["Figma", "React"]);
  const [categoryFilter, setCategoryFilter] = useState<FreelancerCategory | "All">("All");
  const [sortBy, setSortBy] = useState<"match" | "rating" | "price">("match");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const correctedText = `I need a responsive ${projectType.toLowerCase()} designed and built within a ₹${budgetMax} budget by a freelancer near ${locationFilter}.`;

  const startVoice = () => {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (!SpeechRec) {
      setListening(true);
      setTimeout(() => {
        setTranscript(SAMPLE_TRANSCRIPT);
        setListening(false);
      }, 1200);
      return;
    }

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const rec: any = new (SpeechRec as any)();
      rec.lang = "en-IN";
      setListening(true);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      rec.onresult = (e: any) => {
        const text = e.results?.[0]?.[0]?.transcript || SAMPLE_TRANSCRIPT;
        setTranscript(text);
        setListening(false);
      };
      rec.onerror = () => setListening(false);
      rec.start();
    } catch {
      setListening(false);
    }
  };

  const results = useMemo(() => {
    return FREELANCERS.filter((f) => {
      if (categoryFilter !== "All" && f.category !== categoryFilter) return false;
      if (f.hourlyRate > budgetMax + 500) return false;
      if (locationFilter && !f.location.toLowerCase().includes(locationFilter.toLowerCase())) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "rating") return b.assessmentScore - a.assessmentScore;
      if (sortBy === "price") return a.hourlyRate - b.hourlyRate;
      return b.assessmentScore - a.assessmentScore;
    });
  }, [categoryFilter, budgetMax, locationFilter, sortBy]);

  return (
    <AppShell title="AI Voice Requirement Search & Matching">
      <div className="space-y-6">
        {/* ChatGPT-style Voice Box */}
        <div className="rounded-2xl border border-indigo-200 bg-white p-6 shadow-sm dark:border-indigo-900 dark:bg-slate-900">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={startVoice}
                className={`flex h-14 w-14 items-center justify-center rounded-full text-white shadow-md transition ${
                  listening
                    ? "animate-pulse bg-rose-500"
                    : "bg-indigo-600 hover:bg-indigo-700"
                }`}
                aria-label="Start voice search"
              >
                <Mic className="h-6 w-6" />
              </button>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {listening ? "Listening... speak your requirements" : "Speak or type your requirements"}
                </h2>
                <p className="text-xs text-slate-500">
                  {listening ? "▂ ▄ █ ▆ ▃ ▅ █ ▄ ▂" : "Web Speech API enabled with typed fallback"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setTranscript(SAMPLE_TRANSCRIPT);
                setProjectType("Login Page");
                setBudgetMax(500);
                setLocationFilter("Bengaluru");
                setConfirmed(true);
              }}
              className="rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300"
            >
              Use sample
            </button>
          </div>

          {/* Transcript -> Corrected -> Editable Chips */}
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/60">
              <span className="text-[11px] font-semibold uppercase text-slate-400">
                1. Raw Transcript
              </span>
              <input
                type="text"
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                className="mt-1 w-full bg-transparent text-xs text-slate-700 focus:outline-none dark:text-slate-200"
              />
            </div>

            <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3.5 dark:border-indigo-900 dark:bg-indigo-950/30">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase text-indigo-600 dark:text-indigo-300">
                <Sparkles className="h-3 w-3" /> 2. AI-Corrected Requirement
              </span>
              <p className="mt-1 text-xs font-medium text-slate-800 dark:text-slate-100">
                {correctedText}
              </p>
            </div>
          </div>

          {/* Editable Extracted Fields */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Extracted:</span>
              <Chip label={`Project: ${projectType}`} onRemove={() => setProjectType("Web App")} />
              <Chip label={`Budget: ₹${budgetMax}`} onRemove={() => setBudgetMax(1500)} />
              <Chip label={`Location: ${locationFilter || "Any"}`} onRemove={() => setLocationFilter("")} />
              {skillsFilter.map((s) => (
                <Chip
                  key={s}
                  label={s}
                  onRemove={() => setSkillsFilter((prev) => prev.filter((x) => x !== s))}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setConfirmed(true)}
              className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Confirm and search
            </button>
          </div>
        </div>

        {/* Results + Filter Bar */}
        {confirmed && (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Filter Sidebar */}
            <aside className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-3">
              <h3 className="text-sm font-bold">Filters</h3>
              <div>
                <label className="text-xs font-medium text-slate-500">Category</label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as FreelancerCategory | "All")}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                >
                  <option value="All">All Categories</option>
                  <option value="College Student">College Student</option>
                  <option value="Fresher">Fresher</option>
                  <option value="Experienced Freelancer">Experienced Freelancer</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500">
                  Max Rate: ₹{budgetMax}/hr
                </label>
                <input
                  type="range"
                  min={300}
                  max={1500}
                  step={50}
                  value={budgetMax}
                  onChange={(e) => setBudgetMax(Number(e.target.value))}
                  className="mt-2 w-full accent-indigo-600"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500">Location</label>
                <input
                  type="text"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  placeholder="e.g. Bengaluru"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
            </aside>

            {/* Matching Freelancers */}
            <div className="space-y-4 lg:col-span-9">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {results.length} matching freelancers found
                </p>
                <div className="flex items-center gap-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as "match" | "rating" | "price")}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium dark:border-slate-700 dark:bg-slate-900"
                  >
                    <option value="match">Sort: Best Match</option>
                    <option value="rating">Sort: Highest Rating</option>
                    <option value="price">Sort: Lowest Rate</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => setViewMode((v) => (v === "grid" ? "list" : "grid"))}
                    className="rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-700 dark:bg-slate-900"
                    aria-label="Toggle view mode"
                  >
                    {viewMode === "grid" ? <List className="h-4 w-4" /> : <LayoutGrid className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {results.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
                  <p className="text-sm font-medium">No freelancers match those filters.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryFilter("All");
                      setLocationFilter("");
                      setBudgetMax(1500);
                    }}
                    className="mt-3 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div
                  className={
                    viewMode === "grid"
                      ? "grid gap-4 sm:grid-cols-2"
                      : "space-y-3"
                  }
                >
                  {results.map((fl) => {
                    const isSaved = savedFreelancers.includes(fl.id);
                    const stars = fl.assessmentScore / 2;
                    return (
                      <div
                        key={fl.id}
                        className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-3">
                              <Avatar initials={fl.initials} accent="indigo" />
                              <div>
                                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                                  {fl.name}
                                </h4>
                                <p className="text-xs text-slate-500">{fl.category}</p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleSavedFreelancer(fl.id)}
                              className={isSaved ? "text-rose-500" : "text-slate-300 hover:text-rose-400"}
                              aria-label="Save freelancer"
                            >
                              <Heart className={`h-4 w-4 ${isSaved ? "fill-rose-500" : ""}`} />
                            </button>
                          </div>

                          <p className="mt-3 text-xs font-medium text-slate-700 dark:text-slate-300">
                            {fl.title}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {fl.skills.slice(0, 3).map((sk) => (
                              <Chip key={sk.name} label={sk.name} />
                            ))}
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                          <div>
                            <StarRating rating={stars} />
                            <p className="mt-0.5 text-[11px] text-slate-500">
                              ₹{fl.hourlyRate}/hr · {fl.location}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => navigate(`/freelancer/${fl.id}`)}
                              className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                            >
                              View Profile
                            </button>
                            <button
                              type="button"
                              onClick={() => navigate("/messages")}
                              className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                            >
                              Hire
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
