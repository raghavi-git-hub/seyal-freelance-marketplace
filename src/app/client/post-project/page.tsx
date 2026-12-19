import { Footer, Navbar } from "@/components/ui";
import { PostProjectView } from "@/components/pages/PostProjectView";

export default function PostProjectPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PostProjectView />
      </main>
      <Footer />
    </div>
  );
}
