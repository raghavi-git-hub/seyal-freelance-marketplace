import { Footer, Navbar } from "@/components/ui";
import { ClientDashboardView } from "@/components/pages/ClientDashboardView";

export default function ClientDashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <ClientDashboardView />
      </main>
      <Footer />
    </div>
  );
}
