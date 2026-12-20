import { useNavigate } from "react-router-dom";
import { CheckCircle2, Edit3 } from "lucide-react";
import { AppShell } from "../components/AppShell";
import { Avatar, Chip, SemiCircleGauge, StarRating } from "../components/ui";
import { useApp } from "../context/AppContext";

export default function ProfileReviewPage() {
  const { role, freelancerProfile, clientRequirement, setSetupCompleted } = useApp();
  const navigate = useNavigate();

  const isClient = role === "client";
  const stars = freelancerProfile.assessmentScore / 2;

  const handleConfirm = () => {
    setSetupCompleted(true);
    navigate(isClient ? "/client/search" : "/freelancer/dashboard");
  };

  return (
    <AppShell title="Profile Review & Completion">
      <div className="mx-auto grid max-w-4xl gap-6 lg:grid-cols-12">
        <div className="space-y-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-8">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <Avatar
                initials={
                  (isClient ? clientRequirement.clientName : freelancerProfile.fullName).slice(0, 2) ||
                  "U"
                }
                accent={isClient ? "indigo" : "amber"}
                size="lg"
              />
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {isClient ? clientRequirement.clientName : freelancerProfile.fullName}
                </h2>
                <p className="text-xs text-slate-500">
                  {isClient
                    ? `Client · ${clientRequirement.location || "Location set"}`
                    : `${freelancerProfile.category} · ${freelancerProfile.location || "Location set"}`}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate(isClient ? "/client/setup" : "/freelancer/setup")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 dark:border-slate-700"
            >
              <Edit3 className="h-3.5 w-3.5" /> Edit
            </button>
          </div>

          {isClient ? (
            <div className="space-y-3 text-sm">
              <p>
                <span className="font-semibold text-slate-500">Email:</span>{" "}
                {freelancerProfile.email}
              </p>
              <p>
                <span className="font-semibold text-slate-500">Project Title:</span>{" "}
                {clientRequirement.projectTitle || "Not set yet (Optional)"}
              </p>
              <p>
                <span className="font-semibold text-slate-500">Budget:</span>{" "}
                {clientRequirement.budgetAmount > 0
                  ? `₹${clientRequirement.budgetAmount} (${clientRequirement.budgetType})`
                  : "Flexible"}
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-sm">
              <p className="text-slate-600 dark:text-slate-300">{freelancerProfile.bio}</p>
              <div>
                <span className="text-xs font-semibold text-slate-500">Skills</span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {freelancerProfile.techSkills.map((s) => (
                    <Chip key={s} label={s} />
                  ))}
                </div>
              </div>
              <div className="grid gap-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60 sm:grid-cols-2">
                <div>
                  <span className="text-xs text-slate-500">Hourly Rate</span>
                  <p className="text-base font-bold">₹{freelancerProfile.hourlyRate}/hr</p>
                </div>
                <div>
                  <span className="text-xs text-slate-500">Platform Skill-Assessment Score</span>
                  <div className="mt-0.5 flex items-center gap-2">
                    <span className="text-base font-bold">
                      {freelancerProfile.assessmentScore}/10
                    </span>
                    <StarRating rating={stars} />
                  </div>
                </div>
              </div>
              {freelancerProfile.introVideoName && (
                <p className="text-xs text-emerald-600">
                  ✓ Intro Video uploaded: {freelancerProfile.introVideoName}
                </p>
              )}
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleConfirm}
              className={`inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-white ${
                isClient
                  ? "bg-indigo-600 hover:bg-indigo-700"
                  : "bg-amber-500 hover:bg-amber-600"
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              Save and Continue to Dashboard →
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          <SemiCircleGauge value={100} label="Profile complete" />
        </div>
      </div>
    </AppShell>
  );
}
