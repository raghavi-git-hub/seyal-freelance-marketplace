"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  INITIAL_CLIENT_REQUIREMENTS,
  INITIAL_FREELANCERS,
  INITIAL_JOBS,
  INITIAL_PAYMENTS,
  INITIAL_THREADS,
} from "@/lib/seed-data";
import type {
  ChatThread,
  ClientRequirements,
  DesignThemeId,
  FreelancerRecord,
  JobPosting,
  JobProposalRequest,
  PaymentRecord,
  UserRole,
} from "@/lib/seyal-types";

interface SeyalContextValue {
  designTheme: DesignThemeId;
  setDesignTheme: (theme: DesignThemeId) => void;
  isPreviewAccount: boolean;
  isLoggedIn: boolean;
  signOutToFreshMode: () => void;
  enableLoggedInPreview: (role?: UserRole) => void;
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  freelancers: FreelancerRecord[];
  myFreelancer: FreelancerRecord | null;
  saveMyFreelancer: (record: FreelancerRecord) => void;
  clientProfile: ClientRequirements;
  updateClientProfile: (updates: Partial<ClientRequirements>) => void;
  threads: ChatThread[];
  sendMessage: (
    threadId: string,
    senderRole: UserRole,
    text: string,
    attachmentName?: string
  ) => void;
  ensureThreadForFreelancer: (
    freelancer: FreelancerRecord,
    projectTitle?: string
  ) => string;
  payments: PaymentRecord[];
  allocateWorkWithPayment: (
    freelancer: FreelancerRecord,
    projectTitle: string,
    amount: number,
    method: PaymentRecord["method"]
  ) => void;
  withdrawEarnings: (
    amount: number,
    method: PaymentRecord["method"]
  ) => void;
  jobs: JobPosting[];
  jobRequests: JobProposalRequest[];
  submitJobRequest: (
    job: JobPosting,
    proposedPrice: number,
    deliveryDays: number,
    coverNote: string
  ) => string;
  resetDemoState: () => void;
}

const STORAGE_KEY = "seyal_frontend_state_v4";
const DESIGN_STORAGE_KEY = "seyal_design_choice_v1";
const VALID_DESIGNS: DesignThemeId[] = [
  "modern-indigo",
  "sunset-coral",
  "emerald-minimal",
  "midnight-pro",
];

const PREVIEW_FREELANCER: FreelancerRecord = {
  ...INITIAL_FREELANCERS[1],
  id: "fl-current-user",
  name: "Raghavi M",
  email: "raghavi@seyal.in",
  location: "Chennai",
  tier: "fresher",
  tierLabel: "Fresher (Graduated)",
  tierDetail: "B.E. CSE Graduate · Frontend & React Specialist",
  headline: "Frontend Developer (HTML, CSS, JS, React, Tailwind CSS)",
  introVideoCaption:
    "Hi! I'm Raghavi M — watch my personal intro pitch here and check my skills, star rating, and portfolio below!",
  isCurrentUser: true,
};

const PREVIEW_CLIENT: ClientRequirements = {
  name: "Raghavi M",
  email: "raghavi@seyal.in",
  experienceLevel: "Startup Founder",
  preferredLocation: "Chennai",
  projectTitle: "Responsive Login & Dashboard UI",
  requirements:
    "Looking for a clean login page and responsive dashboard within budget.",
  maxBudget: "500",
  onboardingCompleted: true,
};

const SeyalContext = createContext<SeyalContextValue | null>(null);

export function SeyalProvider({ children }: { children: ReactNode }) {
  const [designTheme, setDesignThemeState] =
    useState<DesignThemeId>("modern-indigo");
  const [isPreviewAccount, setIsPreviewAccount] = useState<boolean>(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeRole, setActiveRole] = useState<UserRole>("client");
  const [freelancers, setFreelancers] =
    useState<FreelancerRecord[]>(INITIAL_FREELANCERS);
  const [myFreelancer, setMyFreelancer] = useState<FreelancerRecord | null>(
    null
  );
  const [clientProfile, setClientProfile] = useState<ClientRequirements>(
    INITIAL_CLIENT_REQUIREMENTS
  );
  const [threads, setThreads] = useState<ChatThread[]>(INITIAL_THREADS);
  const [payments, setPayments] = useState<PaymentRecord[]>(INITIAL_PAYMENTS);
  const [jobs, setJobs] = useState<JobPosting[]>(INITIAL_JOBS);
  const [jobRequests, setJobRequests] = useState<JobProposalRequest[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const setDesignTheme = (theme: DesignThemeId) => {
    setDesignThemeState(theme);
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-design", theme);
    }
    try {
      localStorage.setItem(DESIGN_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const qDesign = params.get("design") as DesignThemeId | null;
      const savedDesign = localStorage.getItem(
        DESIGN_STORAGE_KEY
      ) as DesignThemeId | null;
      const resolvedDesign =
        qDesign && VALID_DESIGNS.includes(qDesign)
          ? qDesign
          : savedDesign && VALID_DESIGNS.includes(savedDesign)
            ? savedDesign
            : "modern-indigo";
      setDesignThemeState(resolvedDesign);
      document.documentElement.setAttribute("data-design", resolvedDesign);

      if (params.get("account") === "preview") {
        // Temporary preview only — not saved to localStorage
        setIsPreviewAccount(true);
        setIsLoggedIn(true);
        setMyFreelancer(PREVIEW_FREELANCER);
        setFreelancers([PREVIEW_FREELANCER, ...INITIAL_FREELANCERS]);
        setClientProfile(PREVIEW_CLIENT);
        setThreads(
          INITIAL_THREADS.map((t) => ({ ...t, clientName: "Raghavi M" }))
        );
        setHydrated(true);
        return;
      }

      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.isLoggedIn === "boolean") {
          setIsLoggedIn(parsed.isLoggedIn);
        }
        if (parsed.activeRole) setActiveRole(parsed.activeRole);
        if (Array.isArray(parsed.freelancers)) setFreelancers(parsed.freelancers);
        if ("myFreelancer" in parsed) setMyFreelancer(parsed.myFreelancer);
        if (parsed.clientProfile) setClientProfile(parsed.clientProfile);
        if (Array.isArray(parsed.threads)) setThreads(parsed.threads);
        if (Array.isArray(parsed.payments)) setPayments(parsed.payments);
        if (Array.isArray(parsed.jobs)) setJobs(parsed.jobs);
        if (Array.isArray(parsed.jobRequests)) setJobRequests(parsed.jobRequests);
      }
    } catch {
      // Ignore corrupt localStorage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    // Never save temporary ?account=preview state to localStorage
    if (!hydrated || isPreviewAccount) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          isLoggedIn,
          activeRole,
          freelancers,
          myFreelancer,
          clientProfile,
          threads,
          payments,
          jobs,
          jobRequests,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [
    hydrated,
    isPreviewAccount,
    isLoggedIn,
    activeRole,
    freelancers,
    myFreelancer,
    clientProfile,
    threads,
    payments,
    jobs,
    jobRequests,
  ]);

  const signOutToFreshMode = () => {
    setIsPreviewAccount(false);
    setIsLoggedIn(false);
    setMyFreelancer(null);
    setFreelancers(INITIAL_FREELANCERS);
    setClientProfile(INITIAL_CLIENT_REQUIREMENTS);
    setThreads(INITIAL_THREADS);
  };

  const enableLoggedInPreview = (role?: UserRole) => {
    setIsLoggedIn(true);
    if (role) setActiveRole(role);
    setMyFreelancer((prev) => prev || PREVIEW_FREELANCER);
  };

  const saveMyFreelancer = (record: FreelancerRecord) => {
    const tagged: FreelancerRecord = { ...record, isCurrentUser: true };
    setIsLoggedIn(true);
    setMyFreelancer(tagged);
    setFreelancers((prev) => {
      const withoutPrev = prev.filter((item) => item.id !== tagged.id);
      return [tagged, ...withoutPrev];
    });
  };

  const updateClientProfile = (updates: Partial<ClientRequirements>) => {
    setIsLoggedIn(true);
    setClientProfile((prev) => {
      const next = { ...prev, ...updates };
      if (next.projectTitle.trim() && next.requirements.trim()) {
        const numericBudget = Number(next.maxBudget) || 1000;
        const clientPost: JobPosting = {
          id: "job-client-live",
          clientName: next.name || "Client",
          clientCompany: next.experienceLevel || "Direct Client",
          clientExperience: next.experienceLevel || "Client",
          title: next.projectTitle.trim(),
          description: next.requirements.trim(),
          skills: ["Frontend", "React", "Custom Brief"],
          location: next.preferredLocation || "Remote",
          budget: numericBudget,
          budgetType: "Fixed",
          tierRecommended: "all",
          postedAt: "Just posted",
          status: "Open",
          isUserClientPost: true,
        };
        setJobs((prevJobs) => [
          clientPost,
          ...prevJobs.filter((j) => j.id !== "job-client-live"),
        ]);
      }
      return next;
    });
  };

  const sendMessage = (
    threadId: string,
    senderRole: UserRole,
    text: string,
    attachmentName?: string
  ) => {
    const trimmed = text.trim();
    if (!trimmed && !attachmentName) return;
    const nowLabel = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date());

    setThreads((prev) =>
      prev.map((thread) => {
        if (thread.id !== threadId) return thread;
        const senderName =
          senderRole === "client"
            ? clientProfile.name || thread.clientName
            : thread.freelancerName;
        return {
          ...thread,
          messages: [
            ...thread.messages,
            {
              id: `msg-${Date.now()}`,
              senderRole,
              senderName,
              text: trimmed || `Shared attachment: ${attachmentName}`,
              timestamp: nowLabel,
              attachmentName,
            },
          ],
        };
      })
    );
  };

  const ensureThreadForFreelancer = (
    freelancer: FreelancerRecord,
    projectTitle?: string
  ): string => {
    const existing = threads.find((t) => t.freelancerId === freelancer.id);
    if (existing) return existing.id;

    const newThread: ChatThread = {
      id: `thread-${freelancer.id}-${Date.now()}`,
      freelancerId: freelancer.id,
      freelancerName: freelancer.name,
      freelancerRole: `${freelancer.tierLabel} (${freelancer.starRating.toFixed(1)} ★)`,
      clientName: clientProfile.name || "Client",
      projectTitle:
        projectTitle || clientProfile.projectTitle || "Direct Project Inquiry",
      messages: [
        {
          id: `msg-init-${Date.now()}`,
          senderRole: "client",
          senderName: clientProfile.name || "Client",
          text: `Hi ${freelancer.name}, I saw your ${freelancer.starRating.toFixed(1)}★ profile and would love to discuss "${projectTitle || clientProfile.projectTitle || "my project"}".`,
          timestamp: "Just now",
        },
      ],
    };
    setThreads((prev) => [newThread, ...prev]);
    return newThread.id;
  };

  const allocateWorkWithPayment = (
    freelancer: FreelancerRecord,
    projectTitle: string,
    amount: number,
    method: PaymentRecord["method"]
  ) => {
    const today = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }).format(new Date());

    const newPayment: PaymentRecord = {
      id: `pay-${Date.now()}`,
      title: projectTitle,
      counterparty: freelancer.name,
      amount,
      method,
      status: "Escrow Funded",
      date: today,
      direction: "client-payment",
    };
    setPayments((prev) => [newPayment, ...prev]);
    ensureThreadForFreelancer(freelancer, projectTitle);
  };

  const withdrawEarnings = (
    amount: number,
    method: PaymentRecord["method"]
  ) => {
    if (amount <= 0) return;
    const today = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }).format(new Date());

    const payout: PaymentRecord = {
      id: `payout-${Date.now()}`,
      title: "Freelancer Balance Withdrawal",
      counterparty: `${method} Payout`,
      amount,
      method,
      status: "Withdrawn",
      date: today,
      direction: "freelancer-payout",
    };
    setPayments((prev) => [payout, ...prev]);

    if (myFreelancer) {
      const updated: FreelancerRecord = {
        ...myFreelancer,
        availableBalance: Math.max(0, myFreelancer.availableBalance - amount),
      };
      saveMyFreelancer(updated);
    }
  };

  const submitJobRequest = (
    job: JobPosting,
    proposedPrice: number,
    deliveryDays: number,
    coverNote: string
  ): string => {
    const fl = myFreelancer || PREVIEW_FREELANCER;
    const req: JobProposalRequest = {
      id: `req-${job.id}-${Date.now()}`,
      jobId: job.id,
      freelancerId: fl.id,
      freelancerName: fl.name,
      proposedPrice,
      deliveryDays,
      coverNote: coverNote.trim(),
      requestedAt: "Just now",
      status: "Requested",
    };
    setJobRequests((prev) => [
      req,
      ...prev.filter((r) => r.jobId !== job.id),
    ]);

    const threadId = `thread-job-${job.id}`;
    const newMsgText = `Job Request for "${job.title}": I can deliver this in ${deliveryDays} day(s) for ₹${proposedPrice.toLocaleString("en-IN")}. ${coverNote.trim()}`;
    const nowLabel = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date());

    setThreads((prev) => {
      const existing = prev.find((t) => t.id === threadId);
      if (existing) {
        return prev.map((t) =>
          t.id === threadId
            ? {
                ...t,
                messages: [
                  ...t.messages,
                  {
                    id: `msg-${Date.now()}`,
                    senderRole: "freelancer",
                    senderName: fl.name,
                    text: newMsgText,
                    timestamp: nowLabel,
                  },
                ],
              }
            : t
        );
      }
      const created: ChatThread = {
        id: threadId,
        freelancerId: fl.id,
        freelancerName: fl.name,
        freelancerRole: `${fl.tierLabel} (${fl.starRating.toFixed(1)} ★)`,
        clientName: job.clientName,
        projectTitle: job.title,
        messages: [
          {
            id: `msg-job-${Date.now()}`,
            senderRole: "freelancer",
            senderName: fl.name,
            text: newMsgText,
            timestamp: nowLabel,
          },
        ],
      };
      return [created, ...prev];
    });
    setActiveRole("freelancer");
    return threadId;
  };

  const resetDemoState = () => {
    setIsPreviewAccount(false);
    setIsLoggedIn(false);
    setFreelancers(INITIAL_FREELANCERS);
    setMyFreelancer(null);
    setClientProfile(INITIAL_CLIENT_REQUIREMENTS);
    setThreads(INITIAL_THREADS);
    setPayments(INITIAL_PAYMENTS);
    setJobs(INITIAL_JOBS);
    setJobRequests([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <SeyalContext.Provider
      value={{
        designTheme,
        setDesignTheme,
        isPreviewAccount,
        isLoggedIn,
        signOutToFreshMode,
        enableLoggedInPreview,
        activeRole,
        setActiveRole,
        freelancers,
        myFreelancer,
        saveMyFreelancer,
        clientProfile,
        updateClientProfile,
        threads,
        sendMessage,
        ensureThreadForFreelancer,
        payments,
        allocateWorkWithPayment,
        withdrawEarnings,
        jobs,
        jobRequests,
        submitJobRequest,
        resetDemoState,
      }}
    >
      {children}
    </SeyalContext.Provider>
  );
}

export function useSeyal() {
  const ctx = useContext(SeyalContext);
  if (!ctx) {
    throw new Error("useSeyal must be used inside SeyalProvider");
  }
  return ctx;
}
