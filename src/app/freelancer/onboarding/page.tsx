import { Suspense } from "react";
import { FreelancerOnboardingClient } from "@/components/FreelancerOnboardingClient";

export default function FreelancerOnboardingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-sm text-slate-500">
          Loading freelancer setup...
        </div>
      }
    >
      <FreelancerOnboardingClient />
    </Suspense>
  );
}
