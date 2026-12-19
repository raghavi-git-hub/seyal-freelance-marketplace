import { Footer, Navbar } from "@/components/ui";
import { AuthView } from "@/components/pages/AuthView";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <AuthView mode="login" />
      </main>
      <Footer />
    </div>
  );
}
