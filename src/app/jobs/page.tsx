import { Suspense } from "react";
import { JobsBoardClient } from "@/components/JobsBoardClient";

export default function JobsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F7F2E8] text-sm text-[#2E2E2E]/65">
          Loading Posted Jobs Board...
        </div>
      }
    >
      <JobsBoardClient />
    </Suspense>
  );
}
