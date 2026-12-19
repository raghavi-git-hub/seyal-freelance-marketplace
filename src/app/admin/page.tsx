import { Footer, Navbar } from "@/components/ui";
import { AdminDashboardView } from "@/components/pages/AdminDashboardView";

export default function AdminPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <AdminDashboardView />
      </main>
      <Footer />
    </div>
  );
}
