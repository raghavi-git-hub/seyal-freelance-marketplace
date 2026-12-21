import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useApp } from "../context/AppContext";

export default function AuthCallbackPage() {
  const navigate = useNavigate();
  const { setRole, setSetupCompleted, updateFreelancerProfile, updateClientRequirement } = useApp();
  const [status, setStatus] = useState("Completing sign in...");

  useEffect(() => {
    const run = async () => {
      const intent = localStorage.getItem("seyal_auth_intent") || "signin";
      const { data: userData, error: userErr } = await supabase.auth.getUser();

      if (userErr || !userData.user) {
        navigate("/?authError=Authentication+failed.+Please+try+again.");
        return;
      }

      const user = userData.user;
      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      if (intent === "signin" && !profile) {
        await supabase.auth.signOut();
        navigate("/?authError=No+account+found+with+this+account.+Please+sign+up+first.");
        return;
      }

      if (profile) {
        const userRole = profile.role === "client" ? "client" : "freelancer";
        setRole(userRole);
        setSetupCompleted(Boolean(profile.onboarding_completed));
        updateFreelancerProfile({
          fullName: profile.full_name,
          email: profile.email,
          techSkills: profile.skills || [],
          bio: profile.bio || "",
          assessmentScore: profile.assessment_score || 0,
        });
        updateClientRequirement({ clientName: profile.full_name });
        setStatus(
          intent === "signup"
            ? "You already have an account, signed in!"
            : "Signed in! Redirecting..."
        );
        setTimeout(() => {
          navigate(userRole === "client" ? "/client/search" : "/freelancer/dashboard");
        }, 600);
        return;
      }

      // Intent signup & no profile row yet -> one-time registration
      const metaName =
        user.user_metadata?.full_name ||
        user.user_metadata?.name ||
        user.email?.split("@")[0] ||
        "User";
      updateFreelancerProfile({ fullName: metaName, email: user.email || "" });
      updateClientRequirement({ clientName: metaName });
      setSetupCompleted(false);
      navigate("/role");
    };

    run();
  }, [navigate, setRole, setSetupCompleted, updateFreelancerProfile, updateClientRequirement]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F6F6F4] p-6 dark:bg-slate-950">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <span className="text-2xl font-bold tracking-tight">
          seyal<span className="text-amber-500">.</span>
        </span>
        <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-300">{status}</p>
      </div>
    </div>
  );
}
