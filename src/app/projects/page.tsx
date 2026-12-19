import { Footer, Navbar } from "@/components/ui";
import { ProjectsView } from "@/components/pages/ProjectsView";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams?: Promise<{ q?: string }>;
}) {
  const sp = await searchParams;
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <ProjectsView initialQuery={sp?.q ?? ""} />
      </main>
      <Footer />
    </div>
  );
}
