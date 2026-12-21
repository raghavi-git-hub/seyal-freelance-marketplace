import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function OAuthChooserPage() {
  const { provider } = useParams();
  const navigate = useNavigate();
  const { setRole, setSetupCompleted, updateFreelancerProfile, updateClientRequirement } = useApp();
  const [customEmail, setCustomEmail] = useState("");
  const [showCustom, setShowCustom] = useState(false);

  const savedAccounts: { fullName: string; email: string }[] = (() => {
    try {
      const raw = localStorage.getItem("seyal_accounts");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  })();

  const label =
    provider === "github" ? "GitHub" : provider === "linkedin" ? "LinkedIn" : "Google";

  const handlePick = (name: string, email: string) => {
    const normalized = email.trim().toLowerCase();
    updateFreelancerProfile({ fullName: name, email: normalized });
    updateClientRequirement({ clientName: name });

    const metaRaw = localStorage.getItem(`seyal_user_meta_${normalized}`);
    if (metaRaw) {
      const meta = JSON.parse(metaRaw);
      if (meta.setupCompleted && (meta.role === "client" || meta.role === "freelancer")) {
        setRole(meta.role);
        setSetupCompleted(true);
        navigate(meta.role === "client" ? "/client/search" : "/freelancer/dashboard");
        return;
      }
    }
    setSetupCompleted(false);
    navigate("/role");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F6F6F4] p-4 dark:bg-slate-950">
      <div className="w-full max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-10">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-4 text-xs font-semibold text-slate-500 dark:border-slate-800">
          <span>Sign in with {label}</span>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-12">
          {/* Left Branding */}
          <div className="sm:col-span-5">
            <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              seyal<span className="text-amber-500">.</span>
            </span>
            <h1 className="mt-4 text-2xl font-semibold text-slate-900 dark:text-white">
              Choose an account
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              to continue to <span className="font-semibold text-amber-600">seyal.</span>
            </p>
          </div>

          {/* Right Account List */}
          <div className="divide-y divide-slate-100 dark:divide-slate-800 sm:col-span-7">
            {savedAccounts.length === 0 ? (
              <p className="py-3 text-xs text-slate-500">
                No saved accounts on this device yet. Use another account or sign up first.
              </p>
            ) : (
              savedAccounts.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => handlePick(acc.fullName, acc.email)}
                  className="flex w-full items-center gap-3.5 py-3.5 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/60"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                    {(acc.fullName || acc.email)[0].toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {acc.fullName}
                    </p>
                    <p className="truncate text-xs text-slate-500">{acc.email}</p>
                  </div>
                </button>
              ))
            )}

            {!showCustom ? (
              <button
                type="button"
                onClick={() => setShowCustom(true)}
                className="flex w-full items-center gap-3.5 py-3.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60"
              >
                <UserPlus className="h-5 w-5 text-slate-500" />
                <span>Use another account</span>
              </button>
            ) : (
              <div className="flex gap-2 pt-3">
                <input
                  type="email"
                  placeholder="Enter email..."
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (customEmail.includes("@")) {
                      handlePick(customEmail.split("@")[0], customEmail);
                    }
                  }}
                  className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-white"
                >
                  Continue
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 flex justify-end border-t border-slate-100 pt-4 dark:border-slate-800">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="text-xs font-semibold text-slate-500 hover:text-slate-900"
          >
            ← Back to Login
          </button>
        </div>
      </div>
    </div>
  );
}
