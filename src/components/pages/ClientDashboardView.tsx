"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  BookmarkCheck,
  Briefcase,
  CreditCard,
  FolderKanban,
  LayoutDashboard,
  MessageSquare,
  Plus,
  Search,
  Sparkles,
  Users,
  ArrowUpRight,
} from "lucide-react";
import { PROJECTS, PROPOSALS } from "@/lib/marketplace-data";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Input,
  PageTransition,
  ScrollReveal,
  Sidebar,
  StatCard,
  useToast,
  type SidebarItem,
} from "@/components/ui";

const NAV_ITEMS: SidebarItem[] = [
  { id: "overview", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
  { id: "projects", label: "Posted Projects", icon: <FolderKanban className="h-4 w-4" />, badge: "6" },
  { id: "post", label: "Post New Project", icon: <Plus className="h-4 w-4" />, href: "/client/post-project" },
  { id: "messages", label: "Messages", icon: <MessageSquare className="h-4 w-4" />, badge: "4", href: "/messages" },
  { id: "talent", label: "Find Talent", icon: <Sparkles className="h-4 w-4" />, href: "/freelancer/profile" },
];

const STATUS_TABS = ["All", "Open", "In Progress", "Completed", "Pending Review"] as const;

const statusBadge = {
  Open: "violet",
  "In Progress": "amber",
  Completed: "emerald",
  "Pending Review": "cyan",
  Draft: "neutral",
} as const;

export function ClientDashboardView() {
  const { pushToast } = useToast();
  const [activeNav, setActiveNav] = useState("overview");
  const [statusFilter, setStatusFilter] =
    useState<(typeof STATUS_TABS)[number]>("All");
  const [search, setSearch] = useState("");
  const [shortlisted, setShortlisted] = useState<string[]>(["prop-2"]);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesStatus =
        statusFilter === "All" || project.status === statusFilter;

      const query = search.trim().toLowerCase();

      const matchesQuery =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query);

      return matchesStatus && matchesQuery;
    });
  }, [statusFilter, search]);

  const toggleShortlist = (id: string, name: string) => {
    const exists = shortlisted.includes(id);

    setShortlisted((previous) =>
      exists
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );

    pushToast(exists ? "Removed from shortlist" : "Proposal shortlisted!", {
      description: exists
        ? `${name} moved back to review.`
        : `${name} added to your shortlist.`,
      type: exists ? "info" : "success",
    });
  };

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row">

        <Sidebar
          title="Client Hub"
          items={NAV_ITEMS}
          activeId={activeNav}
          onSelect={setActiveNav}
          user={{
            name: "Hannah Lindqvist",
            role: "NovaPay · Client",
            initials: "HL",
            gradient: "from-violet-600 to-blue-500",
            online: true,
          }}
        />

        <div className="min-w-0 flex-1 space-y-7">

          {/* Welcome Section */}
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-[var(--fm-border)] bg-[var(--fm-surface-solid)] p-6 shadow-sm sm:p-8">
            <div className="max-w-xl">
              <Badge variant="violet">CLIENT WORKSPACE</Badge>

              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--fm-ink)] sm:text-4xl">
                Welcome to your{" "}
                <span className="text-violet-500">Workspace.</span>
              </h1>

              <p className="mt-3 text-sm leading-6 text-[var(--fm-muted)]">
                Manage your projects, discover talented freelancers, and
                keep every milestone on track.
              </p>
            </div>

            <Link href="/client/post-project">
              <Button leftIcon={<Plus className="h-4 w-4" />}>
                Post a Project
              </Button>
            </Link>
          </div>

          {/* Statistics */}
          <section>
            <div className="mb-4">
              <h2 className="text-lg font-bold text-[var(--fm-ink)]">
                Workspace Overview
              </h2>
              <p className="mt-1 text-xs text-[var(--fm-muted)]">
                Your project activity at a glance.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                label="Active Projects"
                value={3}
                delta="+1 this month"
                icon={<Briefcase className="h-5 w-5" />}
              />

              <StatCard
                label="New Proposals"
                value={18}
                delta="5 unread"
                deltaVariant="cyan"
                icon={<Users className="h-5 w-5" />}
              />

              <StatCard
                label="Escrow Balance"
                value={28940}
                prefix="$"
                delta="Protected"
                deltaVariant="emerald"
                icon={<CreditCard className="h-5 w-5" />}
              />

              <StatCard
                label="Shortlisted"
                value={shortlisted.length}
                delta="Ready to hire"
                deltaVariant="violet"
                icon={<BookmarkCheck className="h-5 w-5" />}
              />
            </div>
          </section>

          {/* Posted Projects */}
          <ScrollReveal>
            <Card padding="lg" className="space-y-5">

              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div>
                  <h2 className="text-lg font-bold text-[var(--fm-ink)]">
                    Your Projects
                  </h2>
                  <p className="mt-1 text-xs text-[var(--fm-muted)]">
                    Monitor and manage your posted projects.
                  </p>
                </div>

                <div className="w-full md:w-72">
                  <Input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search projects..."
                    leftIcon={<Search className="h-4 w-4" />}
                    aria-label="Search posted projects"
                  />
                </div>
              </div>

              {/* Status Filters */}
              <div className="flex flex-wrap gap-2">
                {STATUS_TABS.map((tab) => {
                  const active = tab === statusFilter;

                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setStatusFilter(tab)}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                        active
                          ? "border-violet-500 bg-violet-600 text-white shadow-sm"
                          : "border-[var(--fm-border)] text-[var(--fm-muted)] hover:border-violet-500/40 hover:text-[var(--fm-ink)]"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              {/* Projects Table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--fm-border)] text-[11px] uppercase tracking-wider text-[var(--fm-muted)]">
                      <th className="pb-3 font-semibold">Project Title</th>
                      <th className="pb-3 font-semibold">Category</th>
                      <th className="pb-3 font-semibold">Budget</th>
                      <th className="pb-3 font-semibold">Bids</th>
                      <th className="pb-3 font-semibold">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[var(--fm-border)]">
                    {filteredProjects.map((project) => (
                      <tr
                        key={project.id}
                        className="transition-colors hover:bg-slate-500/5"
                      >
                        <td className="py-4 font-semibold text-[var(--fm-ink)]">
                          {project.title}
                        </td>

                        <td className="py-4 text-[var(--fm-muted)]">
                          {project.category}
                        </td>

                        <td className="py-4 font-semibold text-[var(--fm-ink)]">
                          {project.budgetLabel}
                        </td>

                        <td className="py-4 text-[var(--fm-muted)]">
                          {project.proposals}
                        </td>

                        <td className="py-4">
                          <Badge variant={statusBadge[project.status]}>
                            {project.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}

                    {filteredProjects.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className="py-10 text-center text-sm text-[var(--fm-muted)]"
                        >
                          No projects found. Try another search or filter.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </ScrollReveal>

          {/* Recent Proposals */}
          <ScrollReveal>
            <Card padding="lg" className="space-y-5">

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-[var(--fm-ink)]">
                    Recent Proposals
                  </h2>
                  <p className="mt-1 text-xs text-[var(--fm-muted)]">
                    Review freelancer applications and find the right talent.
                  </p>
                </div>

                <Badge variant="violet">
                  {PROPOSALS.length} Received
                </Badge>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {PROPOSALS.map((proposal) => {
                  const isShortlisted = shortlisted.includes(proposal.id);

                  return (
                    <div
                      key={proposal.id}
                      className={`flex flex-col gap-4 rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                        isShortlisted
                          ? "border-emerald-500/30 bg-emerald-500/[0.03]"
                          : "border-[var(--fm-border)] bg-slate-500/[0.03] hover:border-violet-500/40"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <Avatar
                            initials={proposal.initials}
                            gradient={proposal.gradient}
                            size="md"
                            online
                          />

                          <div>
                            <p className="text-sm font-bold text-[var(--fm-ink)]">
                              {proposal.freelancerName}
                            </p>
                            <p className="mt-1 text-xs text-[var(--fm-muted)]">
                              {proposal.freelancerRole}
                            </p>
                          </div>
                        </div>

                        <Badge variant={isShortlisted ? "emerald" : "cyan"}>
                          {proposal.matchScore}% Match
                        </Badge>
                      </div>

                      <div className="rounded-xl bg-slate-500/5 p-3">
                        <p className="text-xs font-semibold text-violet-500">
                          {proposal.projectTitle}
                        </p>
                        <p className="mt-2 text-sm font-bold text-[var(--fm-ink)]">
                          ${proposal.bid.toLocaleString()}
                        </p>
                        <p className="mt-1 text-xs text-[var(--fm-muted)]">
                          Delivery: {proposal.timeline}
                        </p>
                      </div>

                      <p className="text-xs leading-6 text-[var(--fm-ink-soft)]">
                        &ldquo;{proposal.message}&rdquo;
                      </p>

                      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--fm-border)] pt-4">
                        <Button
                          size="sm"
                          variant={isShortlisted ? "secondary" : "outline"}
                          leftIcon={
                            isShortlisted ? (
                              <BookmarkCheck className="h-3.5 w-3.5" />
                            ) : (
                              <Bookmark className="h-3.5 w-3.5" />
                            )
                          }
                          onClick={() =>
                            toggleShortlist(
                              proposal.id,
                              proposal.freelancerName
                            )
                          }
                        >
                          {isShortlisted ? "Shortlisted" : "Shortlist"}
                        </Button>

                        <Link href="/messages">
                          <Button
                            size="sm"
                            rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
                          >
                            Message
                          </Button>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </ScrollReveal>

        </div>
      </div>
    </PageTransition>
  );
}