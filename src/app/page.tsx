import { Footer, Navbar } from "@/components/ui";
import { HomeView } from "@/components/pages/HomeView";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HomeView />
      </main>
      <Footer />
    </div>
  );
}
