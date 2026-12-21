import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppShell } from "../components/AppShell";
import { Chip } from "../components/ui";

const CATEGORY_LIST = [
  { name: "Graphics & Design", tags: ["Beginner-Friendly Jobs", "Small Budget Projects"], jobs: 142 },
  { name: "Programming & Technology", tags: ["Entry-Level Projects", "Beginner-Friendly Jobs"], jobs: 218 },
  { name: "Digital Marketing", tags: ["No Experience Required", "Small Budget Projects"], jobs: 96 },
  { name: "Writing & Translation", tags: ["No Experience Required", "Beginner-Friendly Jobs"], jobs: 134 },
  { name: "Video & Animation", tags: ["Entry-Level Projects", "Small Budget Projects"], jobs: 74 },
  { name: "Data & Analytics", tags: ["Entry-Level Projects"], jobs: 63 },
  { name: "AI Services", tags: ["Beginner-Friendly Jobs", "Entry-Level Projects"], jobs: 89 },
  { name: "Business", tags: ["No Experience Required"], jobs: 51 },
  { name: "Music & Audio", tags: ["Small Budget Projects"], jobs: 38 },
  { name: "Photography", tags: ["No Experience Required", "Small Budget Projects"], jobs: 44 },
];

const FILTERS = [
  "No Experience Required",
  "Entry-Level Projects",
  "Small Budget Projects",
  "Beginner-Friendly Jobs",
];

export default function CategoriesPage() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const visible = activeFilter
    ? CATEGORY_LIST.filter((c) => c.tags.includes(activeFilter))
    : CATEGORY_LIST;

  return (
    <AppShell title="Beginner-Friendly Job Categories">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <Chip
            label="All Categories"
            active={activeFilter === null}
            onClick={() => setActiveFilter(null)}
          />
          {FILTERS.map((f) => (
            <Chip
              key={f}
              label={f}
              active={activeFilter === f}
              onClick={() => setActiveFilter(activeFilter === f ? null : f)}
            />
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => navigate("/client/search")}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-sm transition hover:border-amber-400 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{cat.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{cat.jobs} open jobs</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {cat.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
