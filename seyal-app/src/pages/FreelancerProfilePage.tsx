import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CheckCircle2, Heart, MapPin, MessageSquare, Play } from "lucide-react";
import { AppShell } from "../components/AppShell";
import { Avatar, Chip, ProgressBar, StarRating } from "../components/ui";
import { useApp } from "../context/AppContext";
import { FREELANCERS } from "../data/mockData";

export default function FreelancerProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { savedFreelancers, toggleSavedFreelancer } = useApp();
  const freelancer = FREELANCERS.find((f) => f.id === id) || FREELANCERS[0];

  const [selectedPkg, setSelectedPkg] = useState(0);
  const [hireOpen, setHireOpen] = useState(false);

  const stars = freelancer.assessmentScore / 2;
  const isSaved = savedFreelancers.includes(freelancer.id);

  return (
    <AppShell title="Freelancer Profile Details">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Main */}
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <Avatar initials={freelancer.initials} size="lg" accent="indigo" />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                      {freelancer.name}
                    </h2>
                    {freelancer.verified && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{freelancer.title}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-semibold text-amber-700">
                      {freelancer.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {freelancer.location} ({freelancer.localTime})
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSavedFreelancer(freelancer.id)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold dark:border-slate-700"
              >
                <Heart className={`h-4 w-4 ${isSaved ? "fill-rose-500 text-rose-500" : ""}`} />
                {isSaved ? "Saved" : "Save"}
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-6 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div>
                <span className="text-xs text-slate-500">Assessment Score</span>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold">{freelancer.assessmentScore}/10</span>
                  <StarRating rating={stars} />
                </div>
              </div>
              <div>
                <span className="text-xs text-slate-500">Hourly Rate</span>
                <div className="text-lg font-bold">₹{freelancer.hourlyRate}/hr</div>
              </div>
              <div>
                <span className="text-xs text-slate-500">Response Time</span>
                <div className="text-sm font-semibold">{freelancer.responseTime}</div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {freelancer.bio}
            </p>
          </div>

          {/* Skills with Level Bars */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold">Skills & Proficiency</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {freelancer.skills.map((sk) => (
                <div key={sk.name}>
                  <div className="mb-1 flex justify-between text-xs font-medium">
                    <span>{sk.name}</span>
                    <span>{sk.level}%</span>
                  </div>
                  <ProgressBar value={sk.level} color="indigo" />
                </div>
              ))}
            </div>
          </div>

          {/* Education, Experience & Portfolio */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-base font-bold">Education & Experience</h3>
              <p className="mt-3 text-xs font-semibold text-indigo-600">{freelancer.education}</p>
              <div className="mt-3 space-y-2">
                {freelancer.experienceTimeline.map((exp, i) => (
                  <div key={i} className="text-xs">
                    <p className="font-semibold text-slate-900 dark:text-white">{exp.role}</p>
                    <p className="text-slate-500">
                      {exp.company} · {exp.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-base font-bold">Portfolio</h3>
              <div className="mt-3 space-y-2.5">
                {freelancer.portfolio.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-800"
                  >
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-slate-400">{item.link}</p>
                    </div>
                    <Chip label={item.tag} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Written Reviews */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold">Client Reviews ({freelancer.reviewsCount})</h3>
            <div className="mt-4 space-y-3">
              {freelancer.reviews.map((rev, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">{rev.client}</span>
                    <StarRating rating={rev.rating} />
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Intro Video + Packages + Hire */}
        <div className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold">Introduction Video</h3>
            <div className="mt-3 flex h-36 flex-col items-center justify-center rounded-xl bg-slate-900 text-white">
              <Play className="h-8 w-8 text-amber-400" />
              <span className="mt-2 text-xs text-slate-300">01:15 · Intro & Portfolio Tour</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              {freelancer.packages.map((p, idx) => (
                <button
                  key={p.tier}
                  type="button"
                  onClick={() => setSelectedPkg(idx)}
                  className={`rounded-lg py-1.5 text-xs font-semibold ${
                    selectedPkg === idx
                      ? "bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white"
                      : "text-slate-500"
                  }`}
                >
                  {p.tier}
                </button>
              ))}
            </div>

            <div className="mt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-bold">
                  {freelancer.packages[selectedPkg].tier} Package
                </span>
                <span className="text-xl font-bold text-indigo-600">
                  ₹{freelancer.packages[selectedPkg].price}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {freelancer.packages[selectedPkg].description}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {freelancer.packages[selectedPkg].features.map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>
            </div>

            <div className="mt-5 space-y-2">
              <button
                type="button"
                onClick={() => setHireOpen(true)}
                className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Hire {freelancer.name.split(" ")[0]}
              </button>
              <button
                type="button"
                onClick={() => navigate("/messages")}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-xs font-semibold hover:bg-slate-50 dark:border-slate-700"
              >
                <MessageSquare className="h-4 w-4" /> Message
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hire Modal */}
      {hireOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900">
            <h3 className="text-base font-bold">Confirm Hire — {freelancer.name}</h3>
            <p className="mt-1 text-xs text-slate-500">
              Package: {freelancer.packages[selectedPkg].tier} (₹{freelancer.packages[selectedPkg].price})
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setHireOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => navigate("/messages")}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
              >
                Open Workspace & Escrow →
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
