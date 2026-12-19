"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  CreditCard,
  Filter,
  MapPin,
  MessageSquare,
  Mic,
  MicOff,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
  Wand2,
  X,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useSeyal } from "@/components/SeyalProvider";
import { StarRating } from "@/components/StarRating";
import { AREAS_AND_LOCATIONS } from "@/lib/seed-data";
import type {
  ExperienceTier,
  FreelancerRecord,
  PaymentRecord,
} from "@/lib/seyal-types";
import {
  filterFreelancersBySmartSearch,
  parseVoiceRequirement,
  type VoiceIntentResult,
} from "@/lib/voice-parser";

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionEventLike {
  results: {
    length: number;
    [index: number]: {
      [index: number]: { transcript: string };
    };
  };
}

const SAMPLE_VOICE_PROMPTS = [
  {
    label: "Speech typo test: ₹500 login page nearby",
    raw: "budjet five hundred need only a loggin page with in dis area",
  },
  {
    label: "Java / Python in Bengaluru",
    raw: "need java pyton backend developer in banglore",
  },
  {
    label: "UI/UX Figma designer under ₹1000",
    raw: "looking for ui ux figma designer under 1000",
  },
];

export function ClientHubClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    isPreviewAccount,
    freelancers,
    clientProfile,
    updateClientProfile,
    ensureThreadForFreelancer,
    payments,
    allocateWorkWithPayment,
  } = useSeyal();

  const withPreview = (path: string) =>
    isPreviewAccount
      ? `${path}${path.includes("?") ? "&" : "?"}account=preview`
      : path;

  const [showOnboarding, setShowOnboarding] = useState(
    searchParams.get("setup") === "1" || !clientProfile.onboardingCompleted
  );

  // Client requirements form state (empty by default, examples in placeholders)
  const [clientName, setClientName] = useState(clientProfile.name || "");
  const [clientExperience, setClientExperience] = useState(
    clientProfile.experienceLevel || ""
  );
  const [preferredLocation, setPreferredLocation] = useState(
    clientProfile.preferredLocation || ""
  );
  const [projectTitle, setProjectTitle] = useState(
    clientProfile.projectTitle || ""
  );
  const [requirements, setRequirements] = useState(
    clientProfile.requirements || ""
  );
  const [clientFormError, setClientFormError] = useState("");
  const [savedBanner, setSavedBanner] = useState(false);

  // Pending vs Applied Filters (matches editorial left-sidebar Filter pattern)
  const [draftLocation, setDraftLocation] = useState<string>(
    clientProfile.preferredLocation || "All"
  );
  const [draftTier, setDraftTier] = useState<"All" | ExperienceTier>("All");
  const [selectedLocation, setSelectedLocation] = useState<string>(
    clientProfile.preferredLocation || "All"
  );
  const [tierFilter, setTierFilter] = useState<"All" | ExperienceTier>("All");

  // Voice Smart Search state
  const [searchInput, setSearchInput] = useState("");
  const [voiceIntent, setVoiceIntent] = useState<VoiceIntentResult | null>(
    null
  );
  const [isListening, setIsListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState("");
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  // Allocate & Pay modal state
  const [selectedFreelancer, setSelectedFreelancer] =
    useState<FreelancerRecord | null>(null);
  const [selectedPkgIndex, setSelectedPkgIndex] = useState(0);
  const [offerTitle, setOfferTitle] = useState("");
  const [offerAmount, setOfferAmount] = useState("");
  const [payMethod, setPayMethod] = useState<PaymentRecord["method"]>("UPI");
  const [paidConfirmed, setPaidConfirmed] = useState(false);

  useEffect(() => {
    if (isPreviewAccount && clientProfile.onboardingCompleted) {
      setShowOnboarding(false);
      setClientName(clientProfile.name);
      setClientExperience(clientProfile.experienceLevel);
      setPreferredLocation(clientProfile.preferredLocation);
      setProjectTitle(clientProfile.projectTitle);
      setRequirements(clientProfile.requirements);
      setDraftLocation(clientProfile.preferredLocation || "All");
      setSelectedLocation(clientProfile.preferredLocation || "All");
    }
  }, [isPreviewAccount, clientProfile]);

  const clientPayments = payments.filter(
    (p) => p.direction === "client-payment"
  );

  const filteredFreelancers = useMemo(() => {
    const base = filterFreelancersBySmartSearch(
      freelancers,
      voiceIntent,
      selectedLocation,
      searchInput
    );
    if (tierFilter === "All") return base;
    return base.filter((f) => f.tier === tierFilter);
  }, [freelancers, voiceIntent, selectedLocation, searchInput, tierFilter]);

  const handleSaveRequirements = (e: React.FormEvent) => {
    e.preventDefault();
    setClientFormError("");

    if (!clientName.trim() || !preferredLocation || !projectTitle.trim()) {
      setClientFormError(
        "Please enter your name, preferred location/area, and project title."
      );
      return;
    }

    updateClientProfile({
      name: clientName.trim(),
      experienceLevel: clientExperience || "First-time Hirer",
      preferredLocation,
      projectTitle: projectTitle.trim(),
      requirements: requirements.trim(),
      onboardingCompleted: true,
    });
    setDraftLocation(preferredLocation);
    setSelectedLocation(preferredLocation);
    setSavedBanner(true);
    setShowOnboarding(false);
  };

  const applyVoiceTranscript = (rawText: string) => {
    setSearchInput(rawText);
    if (!rawText.trim()) {
      setVoiceIntent(null);
      return;
    }
    const parsed = parseVoiceRequirement(
      rawText,
      preferredLocation || clientProfile.preferredLocation || "Chennai"
    );
    setVoiceIntent(parsed);
    if (parsed.detectedLocation) {
      setDraftLocation(parsed.detectedLocation);
      setSelectedLocation(parsed.detectedLocation);
    }
  };

  const handleApplyFilters = () => {
    setSelectedLocation(draftLocation);
    setTierFilter(draftTier);
    if (voiceIntent) {
      setVoiceIntent({
        ...voiceIntent,
        detectedLocation: draftLocation === "All" ? null : draftLocation,
      });
    }
  };

  const handleClearFilters = () => {
    setDraftLocation("All");
    setDraftTier("All");
    setSelectedLocation("All");
    setTierFilter("All");
    setSearchInput("");
    setVoiceIntent(null);
    setVoiceStatus("");
  };

  const toggleVoiceListening = () => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setVoiceStatus(
        "Browser microphone speech API is unavailable here — try one of the sample voice transcripts below or type your spoken request!"
      );
      return;
    }

    setVoiceStatus("Listening... speak your budget, requirements, and area.");
    const rec = new SpeechRec();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = "en-IN";

    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      setIsListening(false);
      setVoiceStatus("");
      if (transcript) {
        applyVoiceTranscript(transcript);
      }
    };
    rec.onerror = () => {
      setIsListening(false);
      setVoiceStatus(
        "Could not capture audio. Try a sample voice prompt below or type naturally."
      );
    };
    rec.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = rec;
    setIsListening(true);
    rec.start();
  };

  const handleOpenChat = (fl: FreelancerRecord) => {
    const threadId = ensureThreadForFreelancer(fl, projectTitle);
    router.push(withPreview(`/messages?thread=${threadId}`));
  };

  const openAllocateModal = (fl: FreelancerRecord) => {
    setSelectedFreelancer(fl);
    setSelectedPkgIndex(0);
    const firstPkg = fl.packages?.[0];
    setOfferTitle(
      firstPkg
        ? `${firstPkg.tier} Package — ${firstPkg.includes}`
        : voiceIntent?.scopeSummary &&
            voiceIntent.scopeSummary !== "General Project"
          ? voiceIntent.scopeSummary
          : projectTitle || "Project Milestone"
    );
    setOfferAmount(String(firstPkg?.price ?? fl.minProjectPrice));
    setPaidConfirmed(false);
  };

  const handlePayAndAllocate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFreelancer) return;
    allocateWorkWithPayment(
      selectedFreelancer,
      offerTitle.trim() || "Project Milestone",
      Math.max(100, Number(offerAmount) || selectedFreelancer.minProjectPrice),
      payMethod
    );
    setPaidConfirmed(true);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar variant="workspace" accent="navy" />

      <main className="flex-1">
        {/* SECTION 1: Client Header & Requirements Brief */}
        <section className="mx-auto max-w-6xl px-4 pt-8 pb-6 sm:px-6 lg:px-8">
          <div className="border border-[#2E2E2E] bg-[#EADCC8] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#2E2E2E]">
                  <span className="h-2 w-2 rounded-full bg-[#A84E32]" />
                  Client Workspace
                  {clientProfile.experienceLevel
                    ? ` • ${clientProfile.experienceLevel}`
                    : ""}
                </p>
                <h1 className="mt-2 text-3xl font-bold text-[#2E2E2E] sm:text-4xl">
                  Find <span className="font-italic-accent">top-rated</span>{" "}
                  talent
                </h1>
                <p className="mt-1 text-sm text-[#2E2E2E]/80">
                  {clientProfile.onboardingCompleted ? (
                    <>
                      Welcome,{" "}
                      <strong className="text-[#2E2E2E]">
                        {clientProfile.name}
                      </strong>
                      . Preferred Area:{" "}
                      <strong className="text-[#2E2E2E]">
                        {clientProfile.preferredLocation}
                      </strong>
                    </>
                  ) : (
                    "Fill in your brief & preferred area below, or search directly with voice."
                  )}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <Link
                  href={withPreview("/client/guide")}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#2E2E2E] bg-[#A7B89F] px-4 py-2.5 text-xs font-bold text-[#2E2E2E] hover:bg-[#99ab90]"
                >
                  How to Use Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setSavedBanner(false);
                    setShowOnboarding((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] px-4 py-2.5 text-xs font-bold text-[#2E2E2E] hover:bg-white"
                >
                  <SlidersHorizontal className="h-4 w-4 text-[#A84E32]" />
                  {showOnboarding ? "Hide Client Brief" : "Client Setup & Brief"}
                </button>
                <Link
                  href={withPreview("/messages")}
                  className="editorial-btn-primary inline-flex items-center gap-1.5 rounded-sm px-4 py-2.5 text-xs font-bold"
                >
                  <MessageSquare className="h-4 w-4" />
                  Direct Chat &amp; Escrow
                </Link>
              </div>
            </div>

            {savedBanner && (
              <div className="mt-4 flex items-center justify-between border border-[#2E2E2E] bg-[#A7B89F]/50 px-4 py-3 text-xs font-semibold text-[#2E2E2E]">
                <span>
                  Requirements saved! Showing freelancers filtered for{" "}
                  <strong>{preferredLocation}</strong>.
                </span>
                <button
                  type="button"
                  onClick={() => setSavedBanner(false)}
                  className="font-bold underline"
                >
                  Dismiss
                </button>
              </div>
            )}

            {showOnboarding && (
              <div className="mt-6 border border-[#2E2E2E] bg-[#FBF8F1] p-6">
                <div className="flex items-center justify-between border-b border-[#2E2E2E]/15 pb-3">
                  <div>
                    <h2 className="text-base font-bold text-[#2E2E2E]">
                      Client Profile &amp; Project Requirements
                    </h2>
                    <p className="text-xs text-[#2E2E2E]/70">
                      Enter your experience, preferred location/area, and
                      project goal.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowOnboarding(false)}
                    className="p-1 text-[#2E2E2E]/60 hover:text-[#2E2E2E]"
                    aria-label="Collapse requirements"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <form
                  onSubmit={handleSaveRequirements}
                  className="mt-4 grid gap-4 sm:grid-cols-2"
                >
                  {clientFormError && (
                    <div className="border border-[#A84E32] bg-[#F8ECE6] px-4 py-2.5 text-xs font-bold text-[#A84E32] sm:col-span-2">
                      {clientFormError}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-xs font-bold text-[#2E2E2E]"
                    >
                      Client Name *
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g., Raghavi M"
                      className="mt-1 w-full border border-[#2E2E2E] bg-white px-3.5 py-2.5 text-sm placeholder:text-[#2E2E2E]/45 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="client-exp"
                      className="block text-xs font-bold text-[#2E2E2E]"
                    >
                      Client Experience
                    </label>
                    <select
                      id="client-exp"
                      value={clientExperience}
                      onChange={(e) => setClientExperience(e.target.value)}
                      className="mt-1 w-full border border-[#2E2E2E] bg-white px-3.5 py-2.5 text-sm focus:outline-none"
                    >
                      <option value="">
                        Select experience (e.g., First-time Hirer)
                      </option>
                      <option value="First-time Hirer">First-time Hirer</option>
                      <option value="Startup Founder">Startup Founder</option>
                      <option value="Product / Tech Lead">
                        Product / Tech Lead
                      </option>
                      <option value="Enterprise Manager">
                        Enterprise Manager
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="client-location"
                      className="block text-xs font-bold text-[#2E2E2E]"
                    >
                      Preferred Location / Area Filter *
                    </label>
                    <select
                      id="client-location"
                      value={preferredLocation}
                      onChange={(e) => setPreferredLocation(e.target.value)}
                      className="mt-1 w-full border border-[#2E2E2E] bg-white px-3.5 py-2.5 text-sm focus:outline-none"
                    >
                      <option value="">
                        Select preferred area (e.g., Chennai)
                      </option>
                      {AREAS_AND_LOCATIONS.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="client-project-title"
                      className="block text-xs font-bold text-[#2E2E2E]"
                    >
                      Project Title / Goal *
                    </label>
                    <input
                      id="client-project-title"
                      type="text"
                      value={projectTitle}
                      onChange={(e) => setProjectTitle(e.target.value)}
                      placeholder="e.g., Clean Login & Onboarding UI"
                      className="mt-1 w-full border border-[#2E2E2E] bg-white px-3.5 py-2.5 text-sm placeholder:text-[#2E2E2E]/45 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="client-reqs"
                      className="block text-xs font-bold text-[#2E2E2E]"
                    >
                      Requirements Details
                    </label>
                    <textarea
                      id="client-reqs"
                      rows={2}
                      value={requirements}
                      onChange={(e) => setRequirements(e.target.value)}
                      placeholder="e.g., Looking for a responsive login page with clean styling and fast turnaround..."
                      className="mt-1 w-full border border-[#2E2E2E] bg-white p-3 text-sm placeholder:text-[#2E2E2E]/45 focus:outline-none"
                    />
                  </div>

                  <div className="flex justify-end sm:col-span-2">
                    <button
                      type="submit"
                      className="editorial-btn-primary rounded-sm px-5 py-2.5 text-xs font-bold"
                    >
                      Save Requirements &amp; Apply Location
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 2: Voice-Based Smart Search (Separate Editorial Card) */}
        <section className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="border border-[#2E2E2E] bg-[#FBF8F1] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#A84E32]">
                  <Wand2 className="h-3.5 w-3.5" />
                  Voice-Based Smart Search (Auto-Corrects Speech &amp; Grammar)
                </span>
                <p className="mt-0.5 text-xs text-[#2E2E2E]/75">
                  Speak naturally—even with typos like &ldquo;budget 500, need
                  only a login page, within this area&rdquo;.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={toggleVoiceListening}
                className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-sm border border-[#2E2E2E] px-5 py-3 text-xs font-bold shadow-[2px_2px_0_#2E2E2E] transition ${
                  isListening
                    ? "animate-pulse bg-[#A84E32] text-white"
                    : "bg-[#D98B6B] text-[#2E2E2E] hover:bg-[#cf7d5c]"
                }`}
              >
                {isListening ? (
                  <>
                    <MicOff className="h-4 w-4" />
                    Stop Listening
                  </>
                ) : (
                  <>
                    <Mic className="h-4 w-4" />
                    Speak Requirement
                  </>
                )}
              </button>

              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2E2E2E]/55" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => applyVoiceTranscript(e.target.value)}
                  placeholder='Speak or type: "budget 500, need only a login page, within this area"'
                  aria-label="Voice or smart search input"
                  className="w-full border border-[#2E2E2E] bg-white py-3 pl-10 pr-4 text-sm text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none"
                />
              </div>
            </div>

            {voiceStatus && (
              <p className="mt-2 text-xs font-semibold text-[#A84E32]">
                {voiceStatus}
              </p>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#2E2E2E]/70">
                Try sample voice inputs:
              </span>
              {SAMPLE_VOICE_PROMPTS.map((sample) => (
                <button
                  key={sample.label}
                  type="button"
                  onClick={() => applyVoiceTranscript(sample.raw)}
                  className="rounded-full border border-[#2E2E2E]/35 bg-white px-3 py-1 text-xs font-semibold text-[#2E2E2E] transition hover:border-[#2E2E2E] hover:bg-[#EADCC8]"
                >
                  {sample.label}
                </button>
              ))}
            </div>

            {voiceIntent && (
              <div className="mt-4 border border-[#2E2E2E] bg-[#A7B89F]/30 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2E2E2E]">
                    <Sparkles className="h-3.5 w-3.5 text-[#A84E32]" />
                    Understood &amp; Auto-Corrected Query
                  </span>
                  {voiceIntent.correctionsApplied.length > 0 && (
                    <span className="text-[11px] font-medium text-[#2E2E2E]/75">
                      Fixed: {voiceIntent.correctionsApplied.join(" • ")}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-bold text-[#2E2E2E]">
                  &ldquo;{voiceIntent.correctedQuery}&rdquo;
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
                  <span className="border border-[#2E2E2E]/30 bg-white px-2.5 py-1 font-semibold text-[#2E2E2E]">
                    Scope: {voiceIntent.scopeSummary}
                  </span>
                  {voiceIntent.maxBudget && (
                    <span className="border border-[#2E2E2E]/30 bg-white px-2.5 py-1 font-semibold text-[#4B5D44]">
                      Budget ≤ ₹{voiceIntent.maxBudget.toLocaleString("en-IN")}
                    </span>
                  )}
                  {voiceIntent.detectedLocation && (
                    <span className="border border-[#2E2E2E]/30 bg-white px-2.5 py-1 font-semibold text-[#A84E32]">
                      Area: {voiceIntent.detectedLocation}
                    </span>
                  )}
                  {voiceIntent.detectedSkills.map((sk) => (
                    <span
                      key={sk}
                      className="border border-[#2E2E2E]/25 bg-white px-2.5 py-1 font-medium text-[#2E2E2E]"
                    >
                      Skill: {sk}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: Editorial Sidebar Filters + 2-Column Top-Rated Freelancers */}
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#2E2E2E]/20 pb-4">
            <div>
              <h2 className="text-2xl font-bold text-[#2E2E2E]">
                Explore matching freelancers
              </h2>
              <p className="text-xs text-[#2E2E2E]/70">
                {filteredFreelancers.length} freelancers matching{" "}
                {selectedLocation === "All" ? "all areas" : selectedLocation}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start">
            {/* Left Sidebar Filter Panel */}
            <aside className="border border-[#2E2E2E] bg-[#EADCC8] p-5 lg:col-span-3">
              <div className="flex items-center justify-between border-b border-[#2E2E2E]/20 pb-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E2E2E]">
                  <Filter className="h-3.5 w-3.5" />
                  Filters
                </span>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-xs font-bold text-[#A84E32] hover:underline"
                >
                  Clear all
                </button>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="hub-filter-area"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2E2E2E]"
                  >
                    Area / Location
                  </label>
                  <select
                    id="hub-filter-area"
                    value={draftLocation}
                    onChange={(e) => setDraftLocation(e.target.value)}
                    className="mt-1.5 w-full border border-[#2E2E2E] bg-white px-3 py-2 text-xs font-semibold text-[#2E2E2E] focus:outline-none"
                  >
                    <option value="All">All Areas</option>
                    {AREAS_AND_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="hub-filter-tier"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2E2E2E]"
                  >
                    Experience Level
                  </label>
                  <select
                    id="hub-filter-tier"
                    value={draftTier}
                    onChange={(e) =>
                      setDraftTier(e.target.value as "All" | ExperienceTier)
                    }
                    className="mt-1.5 w-full border border-[#2E2E2E] bg-white px-3 py-2 text-xs font-semibold text-[#2E2E2E] focus:outline-none"
                  >
                    <option value="All">All Levels</option>
                    <option value="experienced">Experienced</option>
                    <option value="fresher">Fresher (Graduated)</option>
                    <option value="college-student">College Student</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2 border-t border-[#2E2E2E]/20 pt-4">
                  <button
                    type="button"
                    onClick={handleApplyFilters}
                    className="btn-apply-filter inline-flex items-center justify-center gap-1 rounded-sm px-3 py-2 text-xs font-bold"
                  >
                    <Filter className="h-3 w-3" />
                    Apply Filter
                  </button>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="btn-clear-filter inline-flex items-center justify-center gap-1 rounded-sm px-3 py-2 text-xs font-bold"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Clear Filter
                  </button>
                </div>
              </div>
            </aside>

            {/* Right 2-Column Freelancer Cards */}
            <div className="lg:col-span-9">
              {filteredFreelancers.length === 0 ? (
                <div className="border border-dashed border-[#2E2E2E] bg-[#FBF8F1] p-10 text-center">
                  <p className="font-display text-lg font-bold text-[#2E2E2E]">
                    No freelancers match that exact filter combination.
                  </p>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="btn-clear-filter mt-3 inline-flex items-center gap-1.5 rounded-sm px-4 py-2 text-xs font-bold"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Clear Filter
                  </button>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {filteredFreelancers.map((fl, idx) => {
                    const circleColors = [
                      "bg-[#D98B6B]",
                      "bg-[#A7B89F]",
                      "bg-[#EADCC8]",
                    ];
                    return (
                      <article
                        key={fl.id}
                        className="flex flex-col justify-between border border-[#2E2E2E] bg-[#FBF8F1] p-5 transition hover:shadow-[4px_4px_0_#2E2E2E]"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-3">
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2E2E2E] text-xs font-bold text-[#2E2E2E] ${
                                  circleColors[idx % circleColors.length]
                                }`}
                              >
                                {fl.name.slice(0, 2).toUpperCase()}
                              </span>
                              <div>
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <p className="text-xs font-bold text-[#2E2E2E]">
                                    {fl.name}
                                  </p>
                                  {fl.isCurrentUser && (
                                    <span className="inline-flex items-center gap-0.5 border border-[#2E2E2E]/30 bg-[#EADCC8] px-1.5 py-0.5 text-[10px] font-bold">
                                      <UserCheck className="h-2.5 w-2.5" />
                                      You
                                    </span>
                                  )}
                                </div>
                                <p className="inline-flex items-center gap-1 text-[11px] text-[#2E2E2E]/70">
                                  <MapPin className="h-3 w-3" />
                                  {fl.location} &bull; {fl.tierLabel}
                                </p>
                              </div>
                            </div>

                            <Link
                              href={withPreview(`/freelancer/profile?id=${fl.id}`)}
                              className="inline-flex shrink-0 items-center gap-1 border border-[#2E2E2E]/30 bg-[#A7B89F]/50 px-2.5 py-0.5 text-[11px] font-bold text-[#2E2E2E]"
                            >
                              <Play className="h-2.5 w-2.5 fill-current" />
                              Reel
                            </Link>
                          </div>

                          <h3 className="mt-4 text-lg font-bold leading-snug text-[#2E2E2E]">
                            {fl.headline}
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#2E2E2E]/80">
                            {fl.bio}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {fl.skills.slice(0, 4).map((sk) => (
                              <span
                                key={sk}
                                className="rounded-full border border-[#2E2E2E]/25 bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#2E2E2E]"
                              >
                                {sk}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-5 space-y-3 border-t border-[#2E2E2E]/15 pt-4">
                          <div className="flex items-center justify-between text-xs">
                            <StarRating
                              rating={fl.starRating}
                              scoreOutOf10={fl.assessmentScore}
                            />
                            <span className="font-mono-num font-bold text-[#2E2E2E]">
                              From ₹{fl.minProjectPrice.toLocaleString("en-IN")}
                            </span>
                          </div>

                          <div className="grid grid-cols-3 gap-2">
                            <Link
                              href={withPreview(`/freelancer/profile?id=${fl.id}`)}
                              className="inline-flex items-center justify-center border border-[#2E2E2E] bg-white py-2 text-[11px] font-bold text-[#A84E32] hover:bg-[#EADCC8]"
                            >
                              Profile &rarr;
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleOpenChat(fl)}
                              className="inline-flex items-center justify-center gap-1 border border-[#2E2E2E] bg-white py-2 text-[11px] font-bold text-[#2E2E2E] hover:bg-[#EADCC8]"
                            >
                              <MessageSquare className="h-3 w-3" />
                              Chat
                            </button>
                            <button
                              type="button"
                              onClick={() => openAllocateModal(fl)}
                              className="editorial-btn-primary inline-flex items-center justify-center gap-1 py-2 text-[11px] font-bold"
                            >
                              <CreditCard className="h-3 w-3" />
                              Pay
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 4: Client Payment & Escrow Milestones (Separate Bottom Band) */}
        <section className="border-t border-[#2E2E2E]/20 bg-[#EADCC8]/45 py-8">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="border border-[#2E2E2E] bg-[#FBF8F1] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-[#2E2E2E]">
                    Client Payments &amp; Escrow Milestones
                  </h2>
                  <p className="text-xs text-[#2E2E2E]/70">
                    Track work allocated and milestone payments funded.
                  </p>
                </div>
                <Link
                  href={withPreview("/messages")}
                  className="text-xs font-bold text-[#A84E32] hover:underline"
                >
                  Manage in Chat &amp; Pay &rarr;
                </Link>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {clientPayments.map((pay) => (
                  <div
                    key={pay.id}
                    className="flex items-center justify-between border border-[#2E2E2E]/30 bg-white p-4 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#2E2E2E]">{pay.title}</p>
                      <p className="text-[#2E2E2E]/70">
                        To: {pay.counterparty} &bull; {pay.method} &bull;{" "}
                        {pay.date}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono-num text-sm font-bold text-[#2E2E2E]">
                        ₹{pay.amount.toLocaleString("en-IN")}
                      </p>
                      <span className="inline-block border border-[#2E2E2E]/20 bg-[#A7B89F]/50 px-2 py-0.5 text-[10px] font-bold text-[#2E2E2E]">
                        {pay.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Client Payment & Work Allocation Modal */}
      {selectedFreelancer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E2E2E]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md border-2 border-[#2E2E2E] bg-[#FBF8F1] p-6 shadow-[6px_6px_0_#2E2E2E]">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#2E2E2E]">
                Allocate Work to {selectedFreelancer.name}
              </h2>
              <button
                type="button"
                onClick={() => setSelectedFreelancer(null)}
                className="p-1 text-[#2E2E2E]/60 hover:text-[#2E2E2E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {paidConfirmed ? (
              <div className="mt-4 border border-[#2E2E2E] bg-[#E7EDE4] p-5 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-[#4B5D44]" />
                <p className="mt-2 text-sm font-bold text-[#2E2E2E]">
                  Payment Funded &amp; Work Allocated!
                </p>
                <p className="mt-1 text-xs text-[#2E2E2E]/80">
                  ₹{Number(offerAmount).toLocaleString("en-IN")} locked in
                  escrow via {payMethod}.
                </p>
                <div className="mt-4 flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenChat(selectedFreelancer)}
                    className="editorial-btn-primary rounded-sm px-4 py-2 text-xs font-bold"
                  >
                    Open Direct Chat
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedFreelancer(null)}
                    className="rounded-sm border border-[#2E2E2E] bg-white px-4 py-2 text-xs font-bold text-[#2E2E2E]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePayAndAllocate} className="mt-4 space-y-4">
                {selectedFreelancer.packages &&
                  selectedFreelancer.packages.length > 0 && (
                    <div>
                      <span className="block text-xs font-bold text-[#2E2E2E]">
                        Select Service Package
                      </span>
                      <div className="mt-1.5 grid grid-cols-3 gap-2">
                        {selectedFreelancer.packages.map((pkg, idx) => (
                          <button
                            key={pkg.tier}
                            type="button"
                            onClick={() => {
                              setSelectedPkgIndex(idx);
                              setOfferTitle(
                                `${pkg.tier} Package — ${pkg.includes}`
                              );
                              setOfferAmount(String(pkg.price));
                            }}
                            className={`border p-2 text-center transition ${
                              selectedPkgIndex === idx
                                ? "border-[#2E2E2E] bg-[#EADCC8]"
                                : "border-[#2E2E2E]/30 bg-white"
                            }`}
                          >
                            <span className="block text-[11px] font-bold text-[#2E2E2E]">
                              {pkg.tier}
                            </span>
                            <span className="font-mono-num block text-xs font-extrabold text-[#A84E32]">
                              ₹{pkg.price.toLocaleString("en-IN")}
                            </span>
                            <span className="block text-[10px] text-[#2E2E2E]/65">
                              {pkg.deliveryDays}d
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                <div>
                  <label
                    htmlFor="alloc-title"
                    className="block text-xs font-bold text-[#2E2E2E]"
                  >
                    Task / Project Scope
                  </label>
                  <input
                    id="alloc-title"
                    type="text"
                    required
                    value={offerTitle}
                    onChange={(e) => setOfferTitle(e.target.value)}
                    className="mt-1 w-full border border-[#2E2E2E] bg-white px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="alloc-amount"
                    className="block text-xs font-bold text-[#2E2E2E]"
                  >
                    Payment Amount (₹)
                  </label>
                  <input
                    id="alloc-amount"
                    type="number"
                    min={100}
                    required
                    value={offerAmount}
                    onChange={(e) => setOfferAmount(e.target.value)}
                    className="mt-1 w-full border border-[#2E2E2E] bg-white px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <span className="block text-xs font-bold text-[#2E2E2E]">
                    Client Payment Option
                  </span>
                  <div className="mt-1.5 grid grid-cols-3 gap-2">
                    {(["UPI", "Card", "Bank Transfer"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setPayMethod(m)}
                        className={`border py-2 text-xs font-bold ${
                          payMethod === m
                            ? "border-[#2E2E2E] bg-[#EADCC8] text-[#2E2E2E]"
                            : "border-[#2E2E2E]/30 bg-white text-[#2E2E2E]/70"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 border border-[#2E2E2E]/25 bg-[#EADCC8]/50 p-2.5 text-[11px] text-[#2E2E2E]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#4B5D44]" />
                  Client funds escrow safely; freelancer receives payout upon
                  approval.
                </div>
                <button
                  type="submit"
                  className="editorial-btn-primary w-full rounded-sm py-2.5 text-sm font-bold"
                >
                  Pay ₹{Number(offerAmount || 0).toLocaleString("en-IN")} &amp;
                  Allocate Work
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
