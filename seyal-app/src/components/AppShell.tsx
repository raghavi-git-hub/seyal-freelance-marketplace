import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  Briefcase,
  CheckCircle2,
  Compass,
  Crown,
  Grid,
  LayoutDashboard,
  Layers,
  LogOut,
  Menu,
  MessageSquare,
  Mic,
  Moon,
  Search,
  Shield,
  Sun,
  UserPlus,
  X,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { Avatar } from "./ui";

export function AppShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const {
    role,
    setupCompleted,
    darkMode,
    toggleDarkMode,
    freelancerProfile,
    clientRequirement,
    notifications,
    markAllNotificationsRead,
  } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [sideSearch, setSideSearch] = useState("");

  const unreadCount = notifications.filter((n) => n.unread).length;

  const clientNav = [
    ...(!setupCompleted ? [{ to: "/client/setup", label: "Project Setup", icon: Briefcase }] : []),
    { to: "/client/search", label: "AI Voice Search", icon: Mic },
    { to: "/categories", label: "Categories", icon: Grid },
    { to: "/preview-studio", label: "Preview Studio", icon: Layers },
    { to: "/messages", label: "Chat & Escrow", icon: MessageSquare },
    { to: "/safe-zone", label: "Safe Zone", icon: Shield },
  ];

  const freelancerNav = [
    { to: "/freelancer/dashboard", label: "Talent Hub", icon: LayoutDashboard },
    ...(!setupCompleted
      ? [
          { to: "/freelancer/setup", label: "Profile Setup", icon: UserPlus },
          { to: "/freelancer/assessment", label: "Skill Assessment", icon: CheckCircle2 },
        ]
      : []),
    { to: "/categories", label: "Categories", icon: Grid },
    { to: "/career-guide", label: "Career Guide", icon: Compass },
    { to: "/membership", label: "Membership", icon: Crown },
    { to: "/messages", label: "Chat & Escrow", icon: MessageSquare },
    { to: "/safe-zone", label: "Safe Zone", icon: Shield },
  ];

  const navItems = (role === "client" ? clientNav : freelancerNav).filter((item) =>
    item.label.toLowerCase().includes(sideSearch.toLowerCase())
  );

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white p-4 dark:bg-slate-900">
      <div>
        <div className="flex items-center justify-between px-2 py-2">
          <Link to="/" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            seyal<span className="text-amber-500">.</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1 text-slate-500 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Sidebar Search */}
        <div className="relative mt-4">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={sideSearch}
            onChange={(e) => setSideSearch(e.target.value)}
            placeholder="Search menu..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-700 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200"
          />
        </div>

        {/* Nav Links */}
        <nav className="mt-5 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? role === "client"
                      ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
                      : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Pinned User Profile Card (click to view & edit profile) */}
      <button
        type="button"
        onClick={() => {
          setMobileOpen(false);
          navigate("/review");
        }}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 p-3 text-left transition hover:border-amber-400 dark:border-slate-800 dark:bg-slate-800/60"
      >
        <div className="flex items-center gap-2.5">
          <Avatar
            initials={role === "client" ? "RM" : "AM"}
            accent={role === "client" ? "indigo" : "amber"}
            size="sm"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
              {role === "client" ? clientRequirement.clientName.split("(")[0].trim() : freelancerProfile.fullName}
            </p>
            <span
              className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                role === "client"
                  ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                  : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
              }`}
            >
              {role === "client" ? "Client · View Profile" : "Freelancer · View Profile"}
            </span>
          </div>
        </div>
      </button>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F6F6F4] dark:bg-slate-950">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-200/80 dark:border-slate-800 lg:block">
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            {SidebarContent}
          </div>
          <div className="flex-1 bg-slate-900/40" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-200/80 bg-white/90 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="truncate text-base font-semibold text-slate-900 dark:text-white sm:text-lg">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Active Role Badge (locked per session) */}
            <span
              className={`rounded-xl px-3 py-1 text-xs font-semibold ${
                role === "client"
                  ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
                  : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
              }`}
            >
              {role === "client" ? "Client Account" : "Freelancer Account"}
            </span>

            <button
              type="button"
              onClick={() => {
                localStorage.removeItem("seyal_active_email");
                navigate("/");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              title="Sign out"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign out</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleDarkMode}
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((o) => !o)}
                className="relative rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-amber-500" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                  <div className="flex items-center justify-between pb-2">
                    <span className="text-xs font-semibold text-slate-900 dark:text-white">
                      Notifications
                    </span>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-[11px] font-medium text-amber-600 hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="space-y-2">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`rounded-xl p-2 text-xs ${
                          n.unread
                            ? "bg-amber-50/70 text-slate-900 dark:bg-amber-950/30 dark:text-slate-100"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        <p className="font-medium">{n.text}</p>
                        <span className="text-[10px] text-slate-400">{n.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
