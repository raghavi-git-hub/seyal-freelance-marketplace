import { Suspense } from "react";
import { FreelancerGuideClient } from "@/components/FreelancerGuideClient";

export default function FreelancerGuidePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F7F2E8] text-sm text-[#2E2E2E]/65">
          Loading Freelancer Dashboard Guide...
        </div>
      }
    >
      <FreelancerGuideClient />
    </Suspense>
  );
}
