"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Sparkles, ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { Avatar } from "./Avatar";

export interface SidebarItem {
  id: string;
  label: string;
  icon: ReactNode;
  badge?: string;
  href?: string;
}

export function Sidebar({
  title,
  items,
  activeId,
  onSelect,
  user,
  footerSlot,
}: {
  title: string;
  items: SidebarItem[];
  activeId: string;
  onSelect: (id: string) => void;
  user: {
    name: string;
    role: string;
    initials: string;
    gradient?: string;
    online?: boolean;
  };
  footerSlot?: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <aside className="flex h-fit w-full flex-col justify-between gap-6 rounded-3xl border border-[var(--fm-border)] bg-[var(--fm-surface-solid)] p-4 shadow-sm lg:sticky lg:top-24 lg:w-64 lg:shrink-0">
      <div className="space-y-6">
        <div className="flex items-center gap-3 px-2 pt-1">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-500 text-white shadow-md">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-[var(--fm-ink)]">{title}</p>
            <p className="text-[11px] text-[var(--fm-muted)]">Workspace</p>
          </div>
        </div>

        <div>
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--fm-muted)]">
            Menu
          </p>

          <nav
            className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
            aria-label={title}
          >
            {items.map((item) => {
              const active =
                item.id === activeId ||
                (item.href !== undefined &&
                  item.href !== "/" &&
                  pathname.startsWith(item.href));

              const classes = `group flex shrink-0 items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-sm font-medium transition-all duration-200 ${
                active
                  ? "border-violet-500/20 bg-violet-500/10 text-violet-600"
                  : "border-transparent text-[var(--fm-muted)] hover:border-[var(--fm-border)] hover:bg-slate-500/5 hover:text-[var(--fm-ink)]"
              }`;

              const content = (
                <>
                  <span className="flex items-center gap-3">
                    <span
                      className={
                        active
                          ? "text-violet-600"
                          : "text-[var(--fm-muted)] group-hover:text-[var(--fm-ink)]"
                      }
                    >
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </span>

                  <span className="flex items-center gap-2">
                    {item.badge && (
                      <span className="rounded-full bg-violet-500/10 px-2 py-0.5 text-[10px] font-bold text-violet-600">
                        {item.badge}
                      </span>
                    )}
                    {active && <ChevronRight className="h-3.5 w-3.5" />}
                  </span>
                </>
              );

              if (item.href) {
                return (
                  <Link key={item.id} href={item.href} className={classes}>
                    {content}
                  </Link>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(item.id)}
                  className={classes}
                >
                  {content}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="hidden space-y-4 border-t border-[var(--fm-border)] pt-4 lg:block">
        {footerSlot}

        <div className="flex items-center gap-3 rounded-2xl border border-[var(--fm-border)] bg-slate-500/5 p-3">
          <Avatar
            initials={user.initials}
            size="sm"
            gradient={user.gradient}
            online={user.online}
          />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[var(--fm-ink)]">
              {user.name}
            </p>
            <p className="truncate text-[11px] text-[var(--fm-muted)]">
              {user.role}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}