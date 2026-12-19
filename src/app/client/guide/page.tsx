import { Suspense } from "react";
import { ClientGuideClient } from "@/components/ClientGuideClient";

export default function ClientGuidePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F7F2E8] text-sm text-[#2E2E2E]/65">
          Loading Client Dashboard Guide...
        </div>
      }
    >
      <ClientGuideClient />
    </Suspense>
  );
}
