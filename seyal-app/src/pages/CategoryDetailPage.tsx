import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, CheckCircle2 } from "lucide-react";
import { AppShell } from "../components/AppShell";
import { Chip } from "../components/ui";
import { CATEGORIES_DATA, type CategoryJob } from "../data/categoriesData";

const FILTERS = [
  "No Experience Required",
  "Entry-Level Projects",
  "Small Budget Projects",
  "Beginner-Friendly Jobs",
];

export default function CategoryDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const category = CATEGORIES_DATA.find((c) => c.slug === slug) || CATEGORIES_DATA[0];

  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState<CategoryJob | null>(null);
  const [applied, setApplied] = useState(false);

  const filteredJobs = activeFilter
    ? category.jobs.filter((j) => j.tags.includes(activeFilter))
    : category.jobs;

  return (
    <AppShell title={category.name}>
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <button
              type="button"
              onClick={() => navigate("/categories")}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Categories
            </button>
            <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
              {category.name} ({filteredJobs.length} jobs)
            </h2>
          </div>
        </div>

        {/* 4 Filter Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <Chip
            label="All Jobs"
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

        {filteredJobs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              No jobs in {category.name} match "{activeFilter}".
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter(null)}
              className="mt-3 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-white"
            >
              Clear Filter
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => (
              <button
                key={job.id}
                type="button"
                onClick={() => {
                  setApplied(false);
                  setSelectedJob(job);
                }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-sm transition hover:border-amber-400 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-semibold text-amber-700">
                    {job.experienceLevel}
                  </span>
                  <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">
                    {job.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500">{job.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {job.skills.map((s) => (
                      <Chip key={s} label={s} />
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                  <span className="font-bold text-slate-900 dark:text-white">₹{job.budget}</span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Calendar className="h-3.5 w-3.5" /> {job.deadline}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Job Detail Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900">
            <span className="text-xs font-semibold text-amber-600">{category.name}</span>
            <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              {selectedJob.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {selectedJob.description}
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-800">
              <div>
                <span className="text-slate-400">Budget</span>
                <p className="font-bold">₹{selectedJob.budget}</p>
              </div>
              <div>
                <span className="text-slate-400">Deadline</span>
                <p className="font-bold">{selectedJob.deadline}</p>
              </div>
              <div>
                <span className="text-slate-400">Level</span>
                <p className="font-bold">{selectedJob.experienceLevel}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {selectedJob.skills.map((s) => (
                <Chip key={s} label={s} />
              ))}
            </div>

            {applied ? (
              <div className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> Proposal submitted for {selectedJob.title}!
              </div>
            ) : (
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setApplied(true)}
                  className="rounded-xl bg-amber-500 px-5 py-2 text-xs font-semibold text-white hover:bg-amber-600"
                >
                  Apply Now
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </AppShell>
  );
}
