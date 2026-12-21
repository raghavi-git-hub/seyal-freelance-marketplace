import React, { createContext, useContext, useEffect, useState } from "react";
import type { FreelancerCategory } from "../data/mockData";

export type UserRole = "client" | "freelancer";
export type EscrowStatus = "Pending" | "In escrow" | "Released";

export interface ChatMessage {
  id: string;
  sender: "client" | "freelancer";
  text: string;
  time: string;
  attachment?: string;
  read: boolean;
}

export interface FreelancerProfileState {
  fullName: string;
  email: string;
  location: string;
  interest: string;
  techSkills: string[];
  nonTechSkills: string[];
  portfolioLink: string;
  hourlyRate: number;
  education: string;
  workExperience: { role: string; company: string; period: string }[];
  languages: string[];
  availability: string;
  bio: string;
  category: FreelancerCategory;
  extraCollege?: string;
  extraYear?: string;
  extraCerts?: string;
  extraYearsExp?: string;
  assessmentScore: number; // out of 10
  introVideoName: string | null;
}

export interface ClientRequirementState {
  clientName: string;
  experience: string;
  projectTitle: string;
  requirements: string;
  skills: string[];
  budgetType: "Fixed" | "Hourly" | "Flexible";
  budgetAmount: number;
  timeline: string;
  location: string;
  preferredCategory: FreelancerCategory | "Any";
}

interface AppContextValue {
  role: UserRole;
  setRole: (r: UserRole) => void;
  setupCompleted: boolean;
  setSetupCompleted: (v: boolean) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  freelancerProfile: FreelancerProfileState;
  updateFreelancerProfile: (patch: Partial<FreelancerProfileState>) => void;
  clientRequirement: ClientRequirementState;
  updateClientRequirement: (patch: Partial<ClientRequirementState>) => void;
  savedFreelancers: string[];
  toggleSavedFreelancer: (id: string) => void;
  savedJobs: string[];
  toggleSavedJob: (id: string) => void;
  escrowStatus: EscrowStatus;
  advanceEscrow: () => void;
  messages: ChatMessage[];
  sendMessage: (text: string, attachment?: string) => void;
  notifications: { id: string; text: string; time: string; unread: boolean }[];
  markAllNotificationsRead: () => void;
}

const DEFAULT_PROFILE: FreelancerProfileState = {
  fullName: "",
  email: "",
  location: "",
  interest: "UI/UX & Frontend",
  techSkills: [],
  nonTechSkills: [],
  portfolioLink: "",
  hourlyRate: 0,
  education: "",
  workExperience: [],
  languages: ["English"],
  availability: "Available Now",
  bio: "",
  category: "Fresher",
  assessmentScore: 0,
  introVideoName: null,
};

const DEFAULT_CLIENT_REQ: ClientRequirementState = {
  clientName: "",
  experience: "",
  projectTitle: "",
  requirements: "",
  skills: [],
  budgetType: "Fixed",
  budgetAmount: 0,
  timeline: "",
  location: "",
  preferredCategory: "Any",
};

const DEFAULT_MESSAGES: ChatMessage[] = [
  {
    id: "m-1",
    sender: "client",
    text: "Hi Aarav! We loved your 9/10 assessment and login flow portfolio. Can you build our login page for ₹500?",
    time: "10:12 AM",
    read: true,
  },
  {
    id: "m-2",
    sender: "freelancer",
    text: "Hi Raghavi! Yes, I can deliver the Figma wireframe + React/Tailwind code within 48 hours.",
    time: "10:15 AM",
    attachment: "login-wireframe-v1.fig",
    read: true,
  },
];

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem("seyal_role");
    return saved === "freelancer" ? "freelancer" : "client";
  });

  const [setupCompleted, setSetupCompleted] = useState<boolean>(() => {
    return localStorage.getItem("seyal_setup_done") === "true";
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem("seyal_dark") === "true";
  });

  const [freelancerProfile, setFreelancerProfile] = useState<FreelancerProfileState>(() => {
    try {
      const raw = localStorage.getItem("seyal_fl_profile");
      return raw ? { ...DEFAULT_PROFILE, ...JSON.parse(raw) } : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const [clientRequirement, setClientRequirement] = useState<ClientRequirementState>(() => {
    try {
      const raw = localStorage.getItem("seyal_client_req");
      return raw ? { ...DEFAULT_CLIENT_REQ, ...JSON.parse(raw) } : DEFAULT_CLIENT_REQ;
    } catch {
      return DEFAULT_CLIENT_REQ;
    }
  });

  const [savedFreelancers, setSavedFreelancers] = useState<string[]>(["fl-1"]);
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [escrowStatus, setEscrowStatus] = useState<EscrowStatus>("Pending");
  const [messages, setMessages] = useState<ChatMessage[]>(DEFAULT_MESSAGES);
  const [notifications, setNotifications] = useState([
    { id: "n-1", text: "TechNova Solutions viewed your profile", time: "5m ago", unread: true },
    { id: "n-2", text: "Skill Assessment 9/10 badge verified", time: "1h ago", unread: true },
    { id: "n-3", text: "New milestone payment ready in escrow", time: "3h ago", unread: false },
  ]);

  useEffect(() => {
    localStorage.setItem("seyal_role", role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem("seyal_setup_done", String(setupCompleted));
    if (setupCompleted && freelancerProfile.email) {
      const emailKey = freelancerProfile.email.toLowerCase();
      localStorage.setItem("seyal_active_email", emailKey);
      localStorage.setItem(
        `seyal_user_meta_${emailKey}`,
        JSON.stringify({
          role,
          setupCompleted: true,
          freelancerProfile,
          clientRequirement,
        })
      );
    }
  }, [setupCompleted, role, freelancerProfile, clientRequirement]);

  useEffect(() => {
    localStorage.setItem("seyal_dark", String(darkMode));
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("seyal_fl_profile", JSON.stringify(freelancerProfile));
  }, [freelancerProfile]);

  useEffect(() => {
    localStorage.setItem("seyal_client_req", JSON.stringify(clientRequirement));
  }, [clientRequirement]);

  const updateFreelancerProfile = (patch: Partial<FreelancerProfileState>) =>
    setFreelancerProfile((prev) => ({ ...prev, ...patch }));

  const updateClientRequirement = (patch: Partial<ClientRequirementState>) =>
    setClientRequirement((prev) => ({ ...prev, ...patch }));

  const toggleSavedFreelancer = (id: string) =>
    setSavedFreelancers((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const toggleSavedJob = (id: string) =>
    setSavedJobs((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const advanceEscrow = () => {
    setEscrowStatus((prev) =>
      prev === "Pending" ? "In escrow" : prev === "In escrow" ? "Released" : "Released"
    );
  };

  const sendMessage = (text: string, attachment?: string) => {
    if (!text.trim() && !attachment) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        sender: role,
        text: text.trim(),
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        attachment,
        read: true,
      },
    ]);
  };

  const markAllNotificationsRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        setupCompleted,
        setSetupCompleted,
        darkMode,
        toggleDarkMode: () => setDarkMode((d) => !d),
        freelancerProfile,
        updateFreelancerProfile,
        clientRequirement,
        updateClientRequirement,
        savedFreelancers,
        toggleSavedFreelancer,
        savedJobs,
        toggleSavedJob,
        escrowStatus,
        advanceEscrow,
        messages,
        sendMessage,
        notifications,
        markAllNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
