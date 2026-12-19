import { Footer, Navbar } from "@/components/ui";
import { FreelancerProfileView } from "@/components/pages/FreelancerProfileView";

export default function FreelancerProfilePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <FreelancerProfileView />
      </main>
      <Footer />
    </div>
  );
}
