import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Trash2, Upload } from "lucide-react";
import { AppShell } from "../components/AppShell";
import { Chip, ProgressBar } from "../components/ui";
import { useApp } from "../context/AppContext";
import type { FreelancerCategory } from "../data/mockData";

const MAIN_CATEGORIES = [
  "Programming & Technology",
  "AI & Automation",
  "Graphics & Design",
  "Digital Marketing",
  "Writing & Translation",
  "Video & Animation",
  "Data & Analytics",
  "Business & Consulting",
];

const SKILL_SUGGESTIONS = ["HTML", "CSS", "JavaScript", "React", "Python", "Node.js", "SQL", "Figma", "Tailwind CSS"];

export default function FreelancerSetupPage() {
  const { freelancerProfile, updateFreelancerProfile, setSetupCompleted } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [country, setCountry] = useState("India");
  const [city, setCity] = useState("");
  const [title, setTitle] = useState("");
  const [skillLevel, setSkillLevel] = useState("Intermediate");
  const [projTitle, setProjTitle] = useState("");
  const [projDesc, setProjDesc] = useState("");
  const [otherSkill, setOtherSkill] = useState("");
  const [projects, setProjects] = useState<{ title: string; desc: string }[]>([]);
  const [currency, setCurrency] = useState("INR (₹)");
  const [error, setError] = useState("");

  const handleNext = () => {
    if (step === 1) {
      if (!freelancerProfile.fullName.trim() || !city.trim() || !title.trim() || !freelancerProfile.bio.trim()) {
        setError("Please fill in all compulsory (*) fields: Name, City/Area, Title, and About yourself.");
        return;
      }
      updateFreelancerProfile({ location: `${city.trim()}, ${country.trim()}` });
      setError("");
      setStep(2);
    } else if (step === 2) {
      if (
        (freelancerProfile.category === "College Student" &&
          (!freelancerProfile.extraCollege?.trim() || !freelancerProfile.extraYear?.trim())) ||
        (freelancerProfile.category === "Fresher" && !freelancerProfile.extraCerts?.trim()) ||
        (freelancerProfile.category === "Experienced Freelancer" &&
          !freelancerProfile.extraYearsExp?.trim())
      ) {
        setError("Please fill in your compulsory (*) college or experience details.");
        return;
      }
      setError("");
      setStep(3);
    } else if (step === 3) {
      if (freelancerProfile.techSkills.length === 0 || projects.length === 0) {
        setError("Please select at least one skill and add at least one portfolio project (*).");
        return;
      }
      setError("");
      setStep(4);
    } else {
      if (freelancerProfile.hourlyRate <= 0) {
        setError("Please enter a valid hourly rate (*).");
        return;
      }
      setError("");
      setSetupCompleted(true);
      navigate("/freelancer/assessment");
    }
  };

  return (
    <AppShell title="Freelancer Profile Setup">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Progress Header */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Step {step} of 4</span>
            <span>{Math.round((step / 4) * 100)}%</span>
          </div>
          <div className="mt-2">
            <ProgressBar value={(step / 4) * 100} />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-base font-bold">A. Basic Information</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-medium text-slate-600">
                    Full name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={freelancerProfile.fullName}
                    onChange={(e) => updateFreelancerProfile({ fullName: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600">
                    Email address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={freelancerProfile.email}
                    readOnly
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600">
                    Country <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600">
                    City / Area <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Bengaluru"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600">
                    Professional title <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Frontend React Developer"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500">Phone number (Optional)</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600">
                  About yourself <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe your background and what you build..."
                  value={freelancerProfile.bio}
                  onChange={(e) => updateFreelancerProfile({ bio: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-base font-bold">B. Which category best describes you?</h2>
              <div className="grid gap-3 sm:grid-cols-3">
                {(["College Student", "Fresher", "Experienced Freelancer"] as FreelancerCategory[]).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => updateFreelancerProfile({ category: cat })}
                      className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition ${
                        freelancerProfile.category === cat
                          ? "border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
                          : "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800"
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>

              <div className="rounded-xl border border-amber-200/70 bg-amber-50/40 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
                {freelancerProfile.category === "College Student" && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="College name *"
                      value={freelancerProfile.extraCollege || ""}
                      onChange={(e) => updateFreelancerProfile({ extraCollege: e.target.value })}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                    />
                    <input
                      type="text"
                      placeholder="Current year of study *"
                      value={freelancerProfile.extraYear || ""}
                      onChange={(e) => updateFreelancerProfile({ extraYear: e.target.value })}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                    />
                  </div>
                )}
                {freelancerProfile.category === "Fresher" && (
                  <input
                    type="text"
                    placeholder="College, Degree & Previous Projects *"
                    value={freelancerProfile.extraCerts || ""}
                    onChange={(e) => updateFreelancerProfile({ extraCerts: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                  />
                )}
                {freelancerProfile.category === "Experienced Freelancer" && (
                  <input
                    type="text"
                    placeholder="Total years of experience & description *"
                    value={freelancerProfile.extraYearsExp || ""}
                    onChange={(e) => updateFreelancerProfile({ extraYearsExp: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                  />
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-base font-bold">C. Skills & D. Portfolio</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-medium text-slate-600">
                    Main category <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={freelancerProfile.interest}
                    onChange={(e) => updateFreelancerProfile({ interest: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                  >
                    {MAIN_CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600">
                    Skill level <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={skillLevel}
                    onChange={(e) => setSkillLevel(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-600">
                  Technical / professional skills <span className="text-rose-500">*</span>
                </label>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {freelancerProfile.techSkills.map((s) => (
                    <Chip
                      key={s}
                      label={s}
                      onRemove={() =>
                        updateFreelancerProfile({
                          techSkills: freelancerProfile.techSkills.filter((x) => x !== s),
                        })
                      }
                    />
                  ))}
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {SKILL_SUGGESTIONS.filter((s) => !freelancerProfile.techSkills.includes(s)).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() =>
                        updateFreelancerProfile({
                          techSkills: [...freelancerProfile.techSkills, s],
                        })
                      }
                      className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs hover:bg-slate-50 dark:border-slate-700"
                    >
                      + {s}
                    </button>
                  ))}
                </div>
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={otherSkill}
                    onChange={(e) => setOtherSkill(e.target.value)}
                    placeholder="Other skill (type here)..."
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (otherSkill.trim() && !freelancerProfile.techSkills.includes(otherSkill.trim())) {
                        updateFreelancerProfile({
                          techSkills: [...freelancerProfile.techSkills, otherSkill.trim()],
                        });
                        setOtherSkill("");
                      }
                    }}
                    className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 dark:border-slate-700"
                  >
                    + Add Other
                  </button>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
                <label className="text-xs font-medium text-slate-600">
                  Portfolio Projects (at least 1) <span className="text-rose-500">*</span>
                </label>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Project title *"
                    value={projTitle}
                    onChange={(e) => setProjTitle(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                  />
                  <input
                    type="text"
                    placeholder="Short description *"
                    value={projDesc}
                    onChange={(e) => setProjDesc(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (projTitle.trim() && projDesc.trim()) {
                      setProjects([...projects, { title: projTitle.trim(), desc: projDesc.trim() }]);
                      setProjTitle("");
                      setProjDesc("");
                    }
                  }}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-amber-600"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Project
                </button>

                <div className="mt-3 space-y-2">
                  {projects.map((p, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                    >
                      <span>
                        <strong>{p.title}</strong> — {p.desc}
                      </span>
                      <button
                        type="button"
                        onClick={() => setProjects(projects.filter((_, i) => i !== idx))}
                        className="text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <h2 className="text-base font-bold">E. Pricing & F. Introduction Video (Optional)</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-medium text-slate-600">
                    Hourly rate <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    placeholder="500"
                    value={freelancerProfile.hourlyRate || ""}
                    onChange={(e) =>
                      updateFreelancerProfile({ hourlyRate: Number(e.target.value) || 0 })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600">
                    Currency <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  >
                    <option>INR (₹)</option>
                    <option>USD ($)</option>
                  </select>
                </div>
              </div>

              <div className="rounded-xl bg-amber-50/70 p-4 text-xs text-slate-700 dark:bg-amber-950/30 dark:text-slate-200">
                <strong>Client Preview:</strong> Clients will see your rate as{" "}
                <span className="font-bold text-amber-700 dark:text-amber-300">
                  {currency.includes("INR") ? "₹" : "$"}
                  {freelancerProfile.hourlyRate || 0}/hr
                </span>
              </div>

              <div className="rounded-xl border border-dashed border-slate-300 p-4 text-xs text-slate-500 dark:border-slate-700">
                <Upload className="mb-1 h-4 w-4 text-amber-500" />
                You can upload your 15–30s Introduction Video on the next step alongside your Skill
                Assessment.
              </div>
            </div>
          )}

          {error && <p className="mt-4 text-xs font-medium text-rose-600">{error}</p>}

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => (step > 1 ? setStep(step - 1) : navigate("/role"))}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-semibold text-white hover:bg-amber-600"
            >
              {step < 4 ? "Continue →" : "Go to Skill Assessment →"}
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
