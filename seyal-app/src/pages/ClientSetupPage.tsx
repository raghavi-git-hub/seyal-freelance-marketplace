import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mic, Upload } from "lucide-react";
import { AppShell } from "../components/AppShell";
import { Chip, ProgressBar } from "../components/ui";
import { useApp } from "../context/AppContext";

export default function ClientSetupPage() {
  const { clientRequirement, freelancerProfile, updateClientRequirement, setSetupCompleted } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [country, setCountry] = useState("India");
  const [city, setCity] = useState(clientRequirement.location || "");
  const [clientType, setClientType] = useState<"Individual" | "Startup" | "Company">("Startup");
  const [companyName, setCompanyName] = useState("");
  const [wantsProject, setWantsProject] = useState(false);
  const [newSkill, setNewSkill] = useState("");
  const [error, setError] = useState("");

  const handleNext = () => {
    if (step === 1) {
      if (!clientRequirement.clientName.trim() || !country.trim() || !city.trim()) {
        setError("Please fill in all compulsory (*) fields: Full name, Country, and City/Area.");
        return;
      }
      updateClientRequirement({ location: `${city.trim()}, ${country.trim()}` });
      setError("");
      setStep(2);
    } else if (step === 2) {
      if (clientType === "Company" && !companyName.trim()) {
        setError("Company name is required for Company accounts.");
        return;
      }
      setError("");
      setStep(3);
    } else {
      if (
        wantsProject &&
        (!clientRequirement.projectTitle.trim() ||
          !clientRequirement.requirements.trim() ||
          (clientRequirement.budgetType !== "Flexible" && clientRequirement.budgetAmount <= 0))
      ) {
        setError("Please fill in Project title, Description, and Budget, or skip project setup.");
        return;
      }
      setError("");
      setSetupCompleted(true);
      navigate("/review");
    }
  };

  return (
    <AppShell title="Client Profile Setup">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Progress Header */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Step {step} of 3</span>
            <span>{Math.round((step / 3) * 100)}%</span>
          </div>
          <div className="mt-2">
            <ProgressBar value={(step / 3) * 100} color="indigo" />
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
                    value={clientRequirement.clientName}
                    onChange={(e) => updateClientRequirement({ clientName: e.target.value })}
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
                  <label className="text-xs font-medium text-slate-500">Phone number (Optional)</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500">Profile picture (Optional)</label>
                  <label className="mt-1 flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-800">
                    <Upload className="h-4 w-4 text-indigo-600" /> Upload photo
                    <input type="file" accept="image/*" className="hidden" />
                  </label>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-base font-bold">B. Client / Business Information & C. Hiring Preferences</h2>
              <div>
                <label className="text-xs font-medium text-slate-600">
                  Client type <span className="text-rose-500">*</span>
                </label>
                <div className="mt-2 grid grid-cols-3 gap-3">
                  {(["Individual", "Startup", "Company"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setClientType(t)}
                      className={`rounded-xl border py-2.5 text-xs font-semibold ${
                        clientType === t
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300"
                          : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-medium text-slate-500">
                    Company name {clientType === "Company" ? <span className="text-rose-500">*</span> : "(Optional)"}
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. TechNova"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500">Industry (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. FinTech, SaaS"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500">Preferred freelancer category (Optional)</label>
                  <select className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800">
                    <option>Any</option>
                    <option>College Student</option>
                    <option>Fresher</option>
                    <option>Experienced Professional</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600">
                    Preferred language <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. English, Hindi"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold">D. Set Up Your First Project (Optional)</h2>
                  <p className="text-xs text-slate-500">
                    You can skip this now and post a project later from your dashboard.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/client/search")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  <Mic className="h-3.5 w-3.5" /> Use AI Voice Search
                </button>
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                <input
                  type="checkbox"
                  checked={wantsProject}
                  onChange={(e) => setWantsProject(e.target.checked)}
                  className="accent-indigo-600"
                />
                Set Up Your First Project now
              </label>

              {wantsProject && (
                <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                  <div>
                    <label className="text-xs font-medium text-slate-600">
                      Project title <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Simple Login Page"
                      value={clientRequirement.projectTitle}
                      onChange={(e) => updateClientRequirement({ projectTitle: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-600">
                      Project description <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Describe what you need..."
                      value={clientRequirement.requirements}
                      onChange={(e) => updateClientRequirement({ requirements: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-medium text-slate-600">
                        Budget (₹) <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="number"
                        value={clientRequirement.budgetAmount || ""}
                        placeholder="500"
                        onChange={(e) =>
                          updateClientRequirement({ budgetAmount: Number(e.target.value) || 0 })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-600">
                        Pricing type <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={clientRequirement.budgetType}
                        onChange={(e) =>
                          updateClientRequirement({
                            budgetType: e.target.value as "Fixed" | "Hourly" | "Flexible",
                          })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                      >
                        <option value="Fixed">Fixed</option>
                        <option value="Hourly">Hourly</option>
                        <option value="Flexible">Flexible</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-600">Required skills</label>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {clientRequirement.skills.map((s) => (
                        <Chip
                          key={s}
                          label={s}
                          onRemove={() =>
                            updateClientRequirement({
                              skills: clientRequirement.skills.filter((x) => x !== s),
                            })
                          }
                        />
                      ))}
                    </div>
                    <div className="mt-2 flex gap-2">
                      <input
                        type="text"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        placeholder="Add skill..."
                        className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (newSkill.trim()) {
                            updateClientRequirement({
                              skills: [...clientRequirement.skills, newSkill.trim()],
                            });
                            setNewSkill("");
                          }
                        }}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              )}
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
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              {step < 3 ? "Continue →" : "Review Profile →"}
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
