import { useNavigate } from "react-router-dom";
import { Briefcase, UserCheck } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function RoleSelectPage() {
  const { setRole, setSetupCompleted } = useApp();
  const navigate = useNavigate();

  const chooseRole = (chosen: "client" | "freelancer") => {
    setRole(chosen);
    setSetupCompleted(false);
    navigate(chosen === "client" ? "/client/setup" : "/freelancer/setup");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F6F6F4] px-6 py-12 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="w-full max-w-4xl text-center">
        <span className="text-2xl font-bold tracking-tight">
          seyal<span className="text-amber-500">.</span>
        </span>
        <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
          Welcome to Seyal! How would you like to use our platform?
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Select one role to continue. You can change your role later in account settings.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {/* Client Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-indigo-200 bg-white p-8 text-left shadow-sm transition hover:border-indigo-400 dark:border-indigo-900 dark:bg-slate-900">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60">
                <Briefcase className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                I WANT TO HIRE (CLIENT)
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Find talented freelancers, discuss your projects, and get your work done.
              </p>
            </div>
            <button
              type="button"
              onClick={() => chooseRole("client")}
              className="mt-6 w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Select Client →
            </button>
          </div>

          {/* Freelancer Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-amber-200 bg-white p-8 text-left shadow-sm transition hover:border-amber-400 dark:border-amber-900 dark:bg-slate-900">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950/60">
                <UserCheck className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                I WANT TO WORK (FREELANCER)
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Showcase your skills, find clients, and earn through your expertise.
              </p>
            </div>
            <button
              type="button"
              onClick={() => chooseRole("freelancer")}
              className="mt-6 w-full rounded-xl bg-amber-500 py-3 text-sm font-semibold text-white hover:bg-amber-600"
            >
              Select Freelancer →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
