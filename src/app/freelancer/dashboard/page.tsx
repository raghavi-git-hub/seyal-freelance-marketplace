import { Footer, Navbar } from "@/components/ui";
import { FreelancerDashboardView } from "@/components/pages/FreelancerDashboardView";

export default function FreelancerDashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <FreelancerDashboardView />
      </main>
      <Footer />
    </div>
  );
}
