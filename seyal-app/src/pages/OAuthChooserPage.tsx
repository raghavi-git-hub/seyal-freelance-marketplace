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
    localStorage.setItem("seyal_active_email", normalized);
    updateFreelancerProfile({ fullName: name, email: normalized });
    updateClientRequirement({ clientName: name });

    // Ensure account is recorded in seyal_accounts
    try {
      const rawAcc = localStorage.getItem("seyal_accounts");
      const accs: { fullName: string; email: string; password?: string }[] = rawAcc
        ? JSON.parse(rawAcc)
        : [];
      if (!accs.some((a) => a.email.toLowerCase() === normalized)) {
        accs.push({ fullName: name, email: normalized, password: "" });
        localStorage.setItem("seyal_accounts", JSON.stringify(accs));
      }
    } catch {
      // ignore
    }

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
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#1e1f20] p-4 text-[#e3e3e3]">
      <div className="w-full max-w-[820px] rounded-[28px] bg-[#0e0e0e] p-8 shadow-2xl sm:p-10">
        <div className="flex items-center gap-2.5 pb-6 text-sm font-medium text-[#e3e3e3]">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#0e0e0e]">
            {label[0]}
          </span>
          <span>Sign in with {label}</span>
        </div>

        <div className="grid gap-8 sm:grid-cols-12">
          {/* Left Branding */}
          <div className="sm:col-span-5">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sm font-bold text-[#0e0e0e]">
              s.
            </div>
            <h1 className="mt-5 text-[32px] font-normal leading-tight text-[#e3e3e3]">
              Choose an account
            </h1>
            <p className="mt-2 text-sm text-[#c4c7c5]">
              to continue to <span className="font-medium text-[#a8c7fa]">seyal.</span>
            </p>
          </div>

          {/* Right Account List */}
          <div className="divide-y divide-[#333537] sm:col-span-7">
            {savedAccounts.length === 0 ? (
              <p className="py-3 text-xs text-[#c4c7c5]">
                No saved accounts on this device yet. Use another account or sign up first.
              </p>
            ) : (
              savedAccounts.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => handlePick(acc.fullName, acc.email)}
                  className="flex w-full items-center gap-3.5 rounded-xl px-2 py-3.5 text-left transition hover:bg-[#2a2b2d]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                    {(acc.fullName || acc.email)[0].toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#e3e3e3]">
                      {acc.fullName}
                    </p>
                    <p className="truncate text-xs text-[#c4c7c5]">{acc.email}</p>
                  </div>
                </button>
              ))
            )}

            {!showCustom ? (
              <button
                type="button"
                onClick={() => setShowCustom(true)}
                className="flex w-full items-center gap-3.5 rounded-xl px-2 py-3.5 text-left text-sm font-medium text-[#e3e3e3] transition hover:bg-[#2a2b2d]"
              >
                <UserPlus className="h-5 w-5 text-[#c4c7c5]" />
                <span>Use another account</span>
              </button>
            ) : (
              <div className="flex gap-2 pt-3">
                <input
                  type="email"
                  placeholder="Enter email..."
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  className="flex-1 rounded-xl border border-[#444746] bg-[#1e1f20] px-3 py-2 text-xs text-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (customEmail.includes("@")) {
                      handlePick(customEmail.split("@")[0], customEmail);
                    }
                  }}
                  className="rounded-xl bg-[#a8c7fa] px-4 py-2 text-xs font-semibold text-[#062e6f]"
                >
                  Continue
                </button>
              </div>
            )}

            <p className="pt-5 text-xs leading-relaxed text-[#c4c7c5]">
              Before using this app, you can review seyal.&apos;s{" "}
              <span className="text-[#a8c7fa]">Privacy Policy</span> and{" "}
              <span className="text-[#a8c7fa]">Terms of Service</span>.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex w-full max-w-[820px] items-center justify-between px-4 text-xs text-[#c4c7c5]">
        <span>English (United States) ▾</span>
        <div className="flex gap-5">
          <button type="button" onClick={() => navigate("/")} className="hover:text-white">
            Back to Login
          </button>
          <span>Help</span>
          <span>Privacy</span>
          <span>Terms</span>
        </div>
      </div>
    </div>
  );
}
