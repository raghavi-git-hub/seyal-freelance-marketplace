import { Footer, Navbar } from "@/components/ui";
import { MessagesView } from "@/components/pages/MessagesView";

export default function MessagesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <MessagesView />
      </main>
      <Footer />
    </div>
  );
}
