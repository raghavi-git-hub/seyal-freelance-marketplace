"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Award,
  Camera,
  CheckCircle2,
  GraduationCap,
  Briefcase,
  Sparkles,
  Square,
  Trash2,
  Upload,
  Video,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useSeyal } from "@/components/SeyalProvider";
import { StarRating } from "@/components/StarRating";
import {
  generateAssessmentQuestions,
  scoreToStarRating,
} from "@/lib/assessment-bank";
import { AREAS_AND_LOCATIONS, SKILL_GROUPS } from "@/lib/seed-data";
import type {
  ExperienceTier,
  FreelancerRecord,
  ServicePackageTier,
} from "@/lib/seyal-types";

const TIER_OPTIONS: Array<{
  id: ExperienceTier;
  label: string;
  subtitle: string;
  fieldLabel: string;
  placeholder: string;
}> = [
  {
    id: "college-student",
    label: "College Student",
    subtitle: "Currently pursuing degree",
    fieldLabel: "College & Current Year",
    placeholder: "e.g., B.Tech CSE, 3rd Year — Anna University",
  },
  {
    id: "fresher",
    label: "Fresher (Graduated)",
    subtitle: "Recent graduate ready for projects",
    fieldLabel: "Degree, Graduation Year & Internships",
    placeholder: "e.g., B.E. CSE 2025 · Frontend Intern at TechNova",
  },
  {
    id: "experienced",
    label: "Experienced",
    subtitle: "Proven client & industry track record",
    fieldLabel: "Years of Experience & Past Role",
    placeholder: "e.g., 4+ yrs Full-Stack Engineer · 12+ client deliveries",
  },
];

export function FreelancerOnboardingClient() {
  const searchParams = useSearchParams();
  const { isPreviewAccount, myFreelancer, saveMyFreelancer, setActiveRole } =
    useSeyal();

  const [step, setStep] = useState<"profile" | "assessment" | "complete">(
    searchParams.get("step") === "complete" &&
      myFreelancer?.assessmentCompleted
      ? "complete"
      : "profile"
  );

  useEffect(() => {
    if (isPreviewAccount && myFreelancer?.assessmentCompleted) {
      setStep("complete");
    }
  }, [isPreviewAccount, myFreelancer]);

  const hasUserSubmitted =
    Boolean(myFreelancer) && myFreelancer?.email !== "karthik@seyal.in";

  // Profile fields
  const [name, setName] = useState(
    searchParams.get("name") || (hasUserSubmitted ? myFreelancer?.name : "") || ""
  );
  const [email, setEmail] = useState(
    searchParams.get("email") || (hasUserSubmitted ? myFreelancer?.email : "") || ""
  );
  const [location, setLocation] = useState(
    (hasUserSubmitted ? myFreelancer?.location : "") || "Chennai"
  );
  const [tier, setTier] = useState<ExperienceTier>(
    (hasUserSubmitted ? myFreelancer?.tier : undefined) || "fresher"
  );
  const [tierDetail, setTierDetail] = useState(
    (hasUserSubmitted ? myFreelancer?.tierDetail : "") || ""
  );
  const [headline, setHeadline] = useState(
    (hasUserSubmitted ? myFreelancer?.headline : "") || ""
  );
  const [selectedSkills, setSelectedSkills] = useState<string[]>(
    myFreelancer?.skills || ["HTML", "CSS", "JavaScript", "React"]
  );
  const [hourlyRate, setHourlyRate] = useState(
    String(myFreelancer?.hourlyRate || 500)
  );
  const [minProjectPrice, setMinProjectPrice] = useState(
    String(myFreelancer?.minProjectPrice || 500)
  );
  const [packages, setPackages] = useState<ServicePackageTier[]>(
    myFreelancer?.packages || [
      {
        tier: "Basic",
        price: 500,
        deliveryDays: 1,
        revisions: "2 Revisions",
        includes: "Single clean page (e.g., Login / Signup UI)",
      },
      {
        tier: "Standard",
        price: 2500,
        deliveryDays: 3,
        revisions: "3 Revisions",
        includes: "Multi-page responsive frontend + form validation",
      },
      {
        tier: "Premium",
        price: 6500,
        deliveryDays: 7,
        revisions: "Unlimited Revisions",
        includes: "Full web app UI + portfolio-ready polish",
      },
    ]
  );
  const [bio, setBio] = useState(
    myFreelancer?.bio ||
      "I build clean, responsive web interfaces and backend APIs. Watch my intro video above and check my portfolio details below."
  );
  const [portfolioTitle, setPortfolioTitle] = useState(
    myFreelancer?.portfolioTitle || ""
  );
  const [portfolioLink, setPortfolioLink] = useState(
    myFreelancer?.portfolioLink || ""
  );
  const [portfolioSummary, setPortfolioSummary] = useState(
    myFreelancer?.portfolioSummary || ""
  );

  // Intro video upload & webcam recording state
  const [videoPreviewUrl, setVideoPreviewUrl] = useState<string>(
    myFreelancer?.introVideoUrl || ""
  );
  const [videoFileName, setVideoFileName] = useState<string>(
    myFreelancer?.introVideoUrl ? "Uploaded personal intro video" : ""
  );
  const [videoError, setVideoError] = useState<string>("");
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const liveVideoRef = useRef<HTMLVideoElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const [introVideoCaption, setIntroVideoCaption] = useState(
    myFreelancer?.introVideoCaption ||
      "Hi! I'm excited to share my past client work and skills in this quick intro. Check my description and portfolio below!"
  );

  useEffect(() => {
    return () => {
      mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const [profileError, setProfileError] = useState("");

  // Assessment state
  const questions = useMemo(
    () => generateAssessmentQuestions(selectedSkills),
    [selectedSkills]
  );
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizError, setQuizError] = useState("");
  const [earnedScore, setEarnedScore] = useState<number>(
    myFreelancer?.assessmentScore || 0
  );
  const [earnedStars, setEarnedStars] = useState<number>(
    myFreelancer?.starRating || 0
  );

  const activeTierMeta =
    TIER_OPTIONS.find((t) => t.id === tier) || TIER_OPTIONS[1];

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setVideoError("");
    setVideoFileName(file.name);

    // Persist small videos (<= 4 MB) as Data URLs so they survive navigation cleanly
    if (file.size <= 4 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setVideoPreviewUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } else {
      setVideoPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleStartCameraRecord = async () => {
    setVideoError("");
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setVideoError(
        "Camera recording is unavailable in this browser. Please upload a video file of yourself instead."
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: true,
      });
      mediaStreamRef.current = stream;
      if (liveVideoRef.current) {
        liveVideoRef.current.srcObject = stream;
        liveVideoRef.current.play().catch(() => {});
      }

      const chunks: Blob[] = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: recorder.mimeType || "video/webm" });
        stream.getTracks().forEach((t) => t.stop());
        mediaStreamRef.current = null;
        setIsRecording(false);
        setVideoFileName("recorded-intro-pitch.webm");
        if (blob.size <= 4 * 1024 * 1024) {
          const reader = new FileReader();
          reader.onload = () => {
            if (typeof reader.result === "string") {
              setVideoPreviewUrl(reader.result);
            }
          };
          reader.readAsDataURL(blob);
        } else {
          setVideoPreviewUrl(URL.createObjectURL(blob));
        }
      };

      recorder.start(250);
      setIsRecording(true);
    } catch {
      setVideoError(
        "Camera/microphone permission was denied. You can upload your own MP4, WebM, or MOV video file instead."
      );
    }
  };

  const handleStopCameraRecord = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }
  };

  const handleStartAssessment = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError("");

    if (!name.trim() || !email.trim()) {
      setProfileError("Please enter your full name and email address.");
      return;
    }
    if (selectedSkills.length === 0) {
      setProfileError(
        "Please select at least one skill so we can tailor your skill assessment."
      );
      return;
    }

    setAnswers({});
    setQuizError("");
    setStep("assessment");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmitAssessment = (e: React.FormEvent) => {
    e.preventDefault();
    setQuizError("");

    if (Object.keys(answers).length < questions.length) {
      setQuizError(
        `Please answer all ${questions.length} questions (${Object.keys(answers).length}/${questions.length} answered).`
      );
      return;
    }

    const correctCount = questions.reduce((total, q) => {
      return answers[q.id] === q.correctIndex ? total + 1 : total;
    }, 0);

    const stars = scoreToStarRating(correctCount);
    setEarnedScore(correctCount);
    setEarnedStars(stars);

    const areas = SKILL_GROUPS.filter((group) =>
      group.skills.some((s) => selectedSkills.includes(s))
    ).map((g) => g.area);

    const record: FreelancerRecord = {
      id: myFreelancer?.id || "fl-current-user",
      name: name.trim(),
      email: email.trim(),
      location,
      tier,
      tierLabel: activeTierMeta.label,
      tierDetail:
        tierDetail.trim() ||
        (tier === "college-student"
          ? "College Student Developer"
          : tier === "fresher"
            ? "Recent Graduate"
            : "Experienced Professional"),
      headline:
        headline.trim() || `${selectedSkills.slice(0, 3).join(", ")} Specialist`,
      areasOfInterest: areas.length > 0 ? areas : ["Frontend Development"],
      skills: selectedSkills,
      hourlyRate: Math.max(100, Number(hourlyRate) || 500),
      minProjectPrice: Math.max(
        100,
        packages[0]?.price || Number(minProjectPrice) || 500
      ),
      packages,
      bio: bio.trim(),
      portfolioTitle: portfolioTitle.trim() || "Featured Client & UI Work",
      portfolioLink:
        portfolioLink.trim() || "https://portfolio.seyal.demo/freelancer",
      portfolioSummary:
        portfolioSummary.trim() ||
        "Responsive web pages, clean UI components, and tested delivery.",
      portfolioImage: "/images/portfolio-saas.jpg",
      avatarImage: "/images/freelancer-avatar.jpg",
      introVideoUrl: videoPreviewUrl || undefined,
      introVideoCaption: introVideoCaption.trim(),
      assessmentCompleted: true,
      assessmentScore: correctCount,
      starRating: stars,
      totalEarnings: myFreelancer?.totalEarnings ?? 18500,
      availableBalance: myFreelancer?.availableBalance ?? 4500,
      clientsCount: myFreelancer?.clientsCount ?? 4,
      pastProjects: myFreelancer?.pastProjects ?? [
        {
          id: "fp-1",
          title: portfolioTitle.trim() || "Responsive Login & Dashboard UI",
          clientName: "Early Client",
          amount: Math.max(500, Number(minProjectPrice) || 500),
          completedAt: "Dec 2026",
          status: "Completed",
          rating: stars,
        },
      ],
      isCurrentUser: true,
    };

    setActiveRole("freelancer");
    saveMyFreelancer(record);
    setStep("complete");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col ">
      <Navbar variant="workspace" accent="teal" />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6">
        {/* Stepper Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border border-[#2E2E2E] bg-[#EADCC8] p-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2E2E2E] bg-[#FBF8F1] px-3 py-1 text-xs font-bold text-[#4B5D44]">
              <Sparkles className="h-3.5 w-3.5" />
              Freelancer Onboarding &amp; Verification
            </span>
            <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#2E2E2E] sm:text-3xl">
              {step === "profile"
                ? "Set Up Your Freelancer Profile"
                : step === "assessment"
                  ? "Skill Assessment Quiz (10 Questions)"
                  : "Profile Verified & Dashboard Unlocked!"}
            </h1>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold">
            <span
              className={`rounded-full border border-[#2E2E2E] px-3 py-1 ${
                step === "profile"
                  ? "bg-[#2E2E2E] text-[#F7F2E8]"
                  : "bg-[#A7B89F] text-[#2E2E2E]"
              }`}
            >
              1. Profile &amp; Video
            </span>
            <span className="text-[#2E2E2E]/45">&rarr;</span>
            <span
              className={`rounded-full border border-[#2E2E2E] px-3 py-1 ${
                step === "assessment"
                  ? "bg-[#2E2E2E] text-[#F7F2E8]"
                  : step === "complete"
                    ? "bg-[#A7B89F] text-[#2E2E2E]"
                    : "bg-[#FBF8F1] text-[#2E2E2E]/65"
              }`}
            >
              2. Skill Quiz (/10)
            </span>
            <span className="text-[#2E2E2E]/45">&rarr;</span>
            <span
              className={`rounded-full border border-[#2E2E2E] px-3 py-1 ${
                step === "complete"
                  ? "bg-[#D98B6B] text-[#2E2E2E]"
                  : "bg-[#FBF8F1] text-[#2E2E2E]/65"
              }`}
            >
              3. Star Rating
            </span>
          </div>
        </div>

        {/* STEP 1: Profile + Tier + Intro Video + Skills */}
        {step === "profile" && (
          <form
            onSubmit={handleStartAssessment}
            className="space-y-6 rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] p-6 shadow-[4px_4px_0_#EADCC8] sm:p-8"
          >
            {profileError && (
              <div className="rounded-sm border border-[#A84E32] bg-[#F8ECE6] px-4 py-3 text-xs font-bold text-[#A84E32]">
                {profileError}
              </div>
            )}

            {/* Experience Tier Selection */}
            <div>
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#2E2E2E]">
                1. Experience Level
              </h2>
              <p className="mt-0.5 text-xs text-[#2E2E2E]/70">
                Select your current stage—tailored details adjust automatically.
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {TIER_OPTIONS.map((opt) => {
                  const active = tier === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTier(opt.id)}
                      className={`flex flex-col items-start rounded-sm border p-4 text-left transition ${
                        active
                          ? "border-[#2E2E2E] bg-[#EADCC8] shadow-[2px_2px_0_#D98B6B]"
                          : "border-[#2E2E2E]/45 bg-white hover:border-[#2E2E2E]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E2E2E]">
                        {opt.id === "experienced" ? (
                          <Briefcase className="h-4 w-4 text-[#A84E32]" />
                        ) : (
                          <GraduationCap className="h-4 w-4 text-[#4B5D44]" />
                        )}
                        {opt.label}
                      </span>
                      <span className="mt-1 text-xs text-[#2E2E2E]/70">
                        {opt.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="tier-detail"
                  className="block text-xs font-bold text-[#2E2E2E]"
                >
                  {activeTierMeta.fieldLabel}
                </label>
                <input
                  id="tier-detail"
                  type="text"
                  value={tierDetail}
                  onChange={(e) => setTierDetail(e.target.value)}
                  placeholder={activeTierMeta.placeholder}
                  className="mt-1.5 w-full rounded-sm border border-[#2E2E2E] bg-white px-3.5 py-2.5 text-sm text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none"
                />
              </div>
            </div>

            {/* Basic Identity & Pricing */}
            <div className="border-t border-[#2E2E2E]/20 pt-6">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#2E2E2E]">
                2. Personal Details &amp; Pricing
              </h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fl-name"
                    className="block text-xs font-bold text-[#2E2E2E]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fl-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Raghavi M"
                    className="mt-1.5 w-full rounded-sm border border-[#2E2E2E] bg-white px-3.5 py-2.5 text-sm text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="fl-email"
                    className="block text-xs font-bold text-[#2E2E2E]"
                  >
                    Email *
                  </label>
                  <input
                    id="fl-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="mt-1.5 w-full rounded-sm border border-[#2E2E2E] bg-white px-3.5 py-2.5 text-sm text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="fl-location"
                    className="block text-xs font-bold text-[#2E2E2E]"
                  >
                    Location / Area
                  </label>
                  <select
                    id="fl-location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-[#2E2E2E] bg-white px-3.5 py-2.5 text-sm text-[#2E2E2E] focus:outline-none"
                  >
                    {AREAS_AND_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="fl-headline"
                    className="block text-xs font-bold text-[#2E2E2E]"
                  >
                    Profile Headline
                  </label>
                  <input
                    id="fl-headline"
                    type="text"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    placeholder="e.g., Frontend React & Tailwind Developer"
                    className="mt-1.5 w-full rounded-sm border border-[#2E2E2E] bg-white px-3.5 py-2.5 text-sm text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="fl-hourly"
                    className="block text-xs font-bold text-[#2E2E2E]"
                  >
                    Hourly Rate (₹ / hr)
                  </label>
                  <input
                    id="fl-hourly"
                    type="number"
                    min={100}
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(e.target.value)}
                    className="font-mono-num mt-1.5 w-full rounded-sm border border-[#2E2E2E] bg-white px-3.5 py-2.5 text-sm text-[#2E2E2E] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="fl-minprice"
                    className="block text-xs font-bold text-[#2E2E2E]"
                  >
                    Starting Small-Task Price (₹)
                  </label>
                  <input
                    id="fl-minprice"
                    type="number"
                    min={100}
                    value={minProjectPrice}
                    onChange={(e) => setMinProjectPrice(e.target.value)}
                    placeholder="e.g., 500 for login page"
                    className="font-mono-num mt-1.5 w-full rounded-sm border border-[#2E2E2E] bg-white px-3.5 py-2.5 text-sm text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Area of Interest & Skills */}
            <div className="border-t border-[#2E2E2E]/20 pt-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#2E2E2E]">
                  3. Area of Interest &amp; Skills *
                </h2>
                <span className="font-mono-num text-xs font-bold text-[#4B5D44]">
                  {selectedSkills.length} selected
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#2E2E2E]/70">
                Your 10-question skill assessment in the next step will be
                generated from these skills.
              </p>

              <div className="mt-4 space-y-4">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.area}>
                    <p className="text-xs font-bold text-[#2E2E2E]/75">
                      {group.area}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {group.skills.map((skill) => {
                        const active = selectedSkills.includes(skill);
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => toggleSkill(skill)}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                              active
                                ? "border-[#2E2E2E] bg-[#A7B89F] text-[#2E2E2E]"
                                : "border-[#2E2E2E]/45 bg-white text-[#2E2E2E]/80 hover:border-[#2E2E2E] hover:bg-[#EADCC8]"
                            }`}
                          >
                            {active ? "✓ " : "+ "}
                            {skill}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Instagram-style Intro Video Upload */}
            <div className="border-t border-[#2E2E2E]/20 pt-6">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#2E2E2E]">
                4. Upload Your Own Intro Video (Personal Pitch Reel)
              </h2>
              <p className="mt-0.5 text-xs text-[#2E2E2E]/70">
                Upload a video of yourself—or record directly with your camera—introducing
                your skills, past client work, and pointing clients to your portfolio below.
              </p>

              <div className="mt-4 grid gap-5 md:grid-cols-12">
                <div className="md:col-span-5">
                  <div className="flex aspect-[9/12] max-h-72 w-full flex-col items-center justify-center overflow-hidden rounded-sm border-2 border-dashed border-[#2E2E2E] bg-[#2E2E2E] text-center text-[#F7F2E8]">
                    {isRecording ? (
                      <video
                        ref={liveVideoRef}
                        muted
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    ) : videoPreviewUrl ? (
                      <video
                        src={videoPreviewUrl}
                        controls
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="p-5">
                        <Video className="mx-auto h-8 w-8 text-[#D98B6B]" />
                        <p className="mt-2 text-xs font-bold text-[#F7F2E8]">
                          Upload or record your own video
                        </p>
                        <p className="mt-1 text-[11px] text-[#EADCC8]/80">
                          MP4, WebM or MOV video of yourself
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col justify-between space-y-4 md:col-span-7">
                  <div className="flex flex-wrap gap-2.5">
                    <label className="editorial-btn-primary inline-flex cursor-pointer items-center gap-2 rounded-sm px-4 py-2.5 text-xs font-bold">
                      <Upload className="h-4 w-4" />
                      Upload My Video File
                      <input
                        type="file"
                        accept="video/*"
                        onChange={handleVideoFileChange}
                        className="sr-only"
                      />
                    </label>
                    {isRecording ? (
                      <button
                        type="button"
                        onClick={handleStopCameraRecord}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-[#2E2E2E] bg-[#A84E32] px-4 py-2.5 text-xs font-bold text-white"
                      >
                        <Square className="h-3.5 w-3.5 fill-current" />
                        Stop &amp; Save Recording
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleStartCameraRecord}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-[#2E2E2E] bg-white px-4 py-2.5 text-xs font-bold text-[#2E2E2E] hover:bg-[#EADCC8]"
                      >
                        <Camera className="h-4 w-4 text-[#A84E32]" />
                        Record Yourself (Camera)
                      </button>
                    )}
                    {videoPreviewUrl && !isRecording && (
                      <button
                        type="button"
                        onClick={() => {
                          setVideoPreviewUrl("");
                          setVideoFileName("");
                        }}
                        className="inline-flex items-center gap-1 rounded-sm border border-[#A84E32] bg-[#F8ECE6] px-3 py-2.5 text-xs font-bold text-[#A84E32]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    )}
                  </div>
                  {videoError && (
                    <p className="rounded-sm border border-[#A84E32] bg-[#F8ECE6] px-3 py-2 text-xs font-semibold text-[#A84E32]">
                      {videoError}
                    </p>
                  )}
                  {videoFileName && (
                    <p className="text-xs font-bold text-[#4B5D44]">
                      Your personal video attached: {videoFileName}
                    </p>
                  )}

                  <div>
                    <label
                      htmlFor="intro-caption"
                      className="block text-xs font-bold text-[#2E2E2E]"
                    >
                      Reel Caption / Pitch Summary
                    </label>
                    <textarea
                      id="intro-caption"
                      rows={3}
                      value={introVideoCaption}
                      onChange={(e) => setIntroVideoCaption(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-[#2E2E2E] bg-white p-3 text-sm text-[#2E2E2E] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Bio & Portfolio Links */}
            <div className="border-t border-[#2E2E2E]/20 pt-6">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#2E2E2E]">
                5. Service Packages (Basic / Standard / Premium)
              </h2>
              <p className="mt-0.5 text-xs text-[#2E2E2E]/70">
                Offer 3 clear fixed-price tiers (like Fiverr gigs) so clients can
                order directly.
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {packages.map((pkg, idx) => (
                  <div
                    key={pkg.tier}
                    className="space-y-2.5 rounded-sm border border-[#2E2E2E] bg-[#EADCC8]/45 p-4"
                  >
                    <span className="inline-block rounded-full border border-[#2E2E2E] bg-[#2E2E2E] px-2.5 py-0.5 text-[11px] font-bold text-[#F7F2E8]">
                      {pkg.tier}
                    </span>
                    <div>
                      <label className="block text-[11px] font-bold text-[#2E2E2E]/75">
                        Price (₹)
                      </label>
                      <input
                        type="number"
                        min={100}
                        value={pkg.price}
                        onChange={(e) => {
                          const val = Math.max(100, Number(e.target.value) || 0);
                          setPackages((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, price: val } : item
                            )
                          );
                        }}
                        className="font-mono-num mt-1 w-full rounded-sm border border-[#2E2E2E] bg-white px-2.5 py-1.5 text-xs font-bold text-[#2E2E2E]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-bold text-[#2E2E2E]/75">
                          Days
                        </label>
                        <input
                          type="number"
                          min={1}
                          value={pkg.deliveryDays}
                          onChange={(e) => {
                            const val = Math.max(1, Number(e.target.value) || 1);
                            setPackages((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, deliveryDays: val } : item
                              )
                            );
                          }}
                          className="font-mono-num mt-1 w-full rounded-sm border border-[#2E2E2E] bg-white px-2 py-1.5 text-xs text-[#2E2E2E]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#2E2E2E]/75">
                          Revisions
                        </label>
                        <input
                          type="text"
                          value={pkg.revisions}
                          onChange={(e) => {
                            const val = e.target.value;
                            setPackages((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, revisions: val } : item
                              )
                            );
                          }}
                          className="mt-1 w-full rounded-sm border border-[#2E2E2E] bg-white px-2 py-1.5 text-xs text-[#2E2E2E]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#2E2E2E]/75">
                        What&apos;s included
                      </label>
                      <input
                        type="text"
                        value={pkg.includes}
                        onChange={(e) => {
                          const val = e.target.value;
                          setPackages((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, includes: val } : item
                            )
                          );
                        }}
                        className="mt-1 w-full rounded-sm border border-[#2E2E2E] bg-white px-2.5 py-1.5 text-xs text-[#2E2E2E]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bio & Portfolio Links */}
            <div className="border-t border-[#2E2E2E]/20 pt-6">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#2E2E2E]">
                6. Description &amp; Portfolio Details
              </h2>
              <div className="mt-3 space-y-4">
                <div>
                  <label
                    htmlFor="fl-bio"
                    className="block text-xs font-bold text-[#2E2E2E]"
                  >
                    About &amp; Services Description
                  </label>
                  <textarea
                    id="fl-bio"
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-[#2E2E2E] bg-white p-3 text-sm text-[#2E2E2E] focus:outline-none"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="port-title"
                      className="block text-xs font-bold text-[#2E2E2E]"
                    >
                      Featured Portfolio Title
                    </label>
                    <input
                      id="port-title"
                      type="text"
                      value={portfolioTitle}
                      onChange={(e) => setPortfolioTitle(e.target.value)}
                      placeholder="e.g., Responsive SaaS Login & Dashboard"
                      className="mt-1.5 w-full rounded-sm border border-[#2E2E2E] bg-white px-3.5 py-2.5 text-sm text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="port-link"
                      className="block text-xs font-bold text-[#2E2E2E]"
                    >
                      Portfolio / GitHub Link
                    </label>
                    <input
                      id="port-link"
                      type="url"
                      value={portfolioLink}
                      onChange={(e) => setPortfolioLink(e.target.value)}
                      placeholder="https://github.com/username/project"
                      className="mt-1.5 w-full rounded-sm border border-[#2E2E2E] bg-white px-3.5 py-2.5 text-sm text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="port-summary"
                    className="block text-xs font-bold text-[#2E2E2E]"
                  >
                    Portfolio Highlight
                  </label>
                  <input
                    id="port-summary"
                    type="text"
                    value={portfolioSummary}
                    onChange={(e) => setPortfolioSummary(e.target.value)}
                    placeholder="Briefly describe what you built and the outcome..."
                    className="mt-1.5 w-full rounded-sm border border-[#2E2E2E] bg-white px-3.5 py-2.5 text-sm text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end border-t border-[#2E2E2E]/20 pt-5">
              <button
                type="submit"
                className="editorial-btn-terracotta inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-bold"
              >
                Save Profile &amp; Start Skill Assessment
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: 10-Question Skill Assessment */}
        {step === "assessment" && (
          <form
            onSubmit={handleSubmitAssessment}
            className="space-y-6 rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] p-6 shadow-[4px_4px_0_#EADCC8] sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2E2E2E]/20 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#4B5D44]">
                  Tailored to: {selectedSkills.slice(0, 5).join(", ")}
                </p>
                <p className="mt-1 text-sm text-[#2E2E2E]/75">
                  Answer all {questions.length} questions. Your score out of 10
                  converts directly into your profile star rating (e.g., 9/10 =
                  4.5 ★).
                </p>
              </div>
              <span className="font-mono-num rounded-full border border-[#2E2E2E] bg-[#EADCC8] px-3 py-1 text-xs font-bold text-[#2E2E2E]">
                {Object.keys(answers).length} / {questions.length} Answered
              </span>
            </div>

            {quizError && (
              <div className="rounded-sm border border-[#A84E32] bg-[#F8ECE6] px-4 py-3 text-xs font-bold text-[#A84E32]">
                {quizError}
              </div>
            )}

            <div className="space-y-5">
              {questions.map((q, index) => (
                <fieldset
                  key={q.id}
                  className="rounded-sm border border-[#2E2E2E] bg-[#EADCC8]/40 p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num text-xs font-bold text-[#A84E32]">
                      Question {index + 1} of {questions.length}
                    </span>
                    <span className="rounded-full border border-[#2E2E2E] bg-[#A7B89F] px-2.5 py-0.5 text-[11px] font-bold text-[#2E2E2E]">
                      {q.skillTag}
                    </span>
                  </div>
                  <legend className="mt-2 text-sm font-bold text-[#2E2E2E]">
                    {q.question}
                  </legend>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      const selected = answers[q.id] === optIdx;
                      return (
                        <label
                          key={opt}
                          className={`flex cursor-pointer items-center gap-2.5 rounded-sm border px-3.5 py-2.5 text-xs font-semibold transition ${
                            selected
                              ? "border-[#2E2E2E] bg-[#D98B6B]/30 text-[#2E2E2E]"
                              : "border-[#2E2E2E]/55 bg-white text-[#2E2E2E]/85 hover:border-[#2E2E2E]"
                          }`}
                        >
                          <input
                            type="radio"
                            name={q.id}
                            checked={selected}
                            onChange={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                [q.id]: optIdx,
                              }))
                            }
                            className="accent-[#2E2E2E]"
                          />
                          <span>{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2E2E2E]/20 pt-5">
              <button
                type="button"
                onClick={() => setStep("profile")}
                className="rounded-sm border border-[#2E2E2E] bg-white px-4 py-2.5 text-xs font-bold text-[#2E2E2E] hover:bg-[#EADCC8]"
              >
                &larr; Edit Profile
              </button>
              <button
                type="submit"
                className="editorial-btn-terracotta inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-bold"
              >
                Submit Assessment &amp; Calculate Rating
                <Award className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: Completion & Unlocked Dashboard */}
        {step === "complete" && (
          <div className="rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] p-8 text-center shadow-[4px_4px_0_#A7B89F]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-sm border border-[#2E2E2E] bg-[#A7B89F] text-[#2E2E2E]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="font-display mt-4 text-2xl font-bold text-[#2E2E2E]">
              Assessment Complete, {myFreelancer?.name || name}!
            </h2>
            <p className="mt-2 text-sm text-[#2E2E2E]/75">
              Your profile, intro pitch, and verified star rating are now live
              and discoverable by Clients.
            </p>

            <div className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-4 rounded-sm border border-[#2E2E2E] bg-[#EADCC8]/55 p-5">
              <div>
                <span className="text-xs font-bold text-[#2E2E2E]/70">
                  Assessment Score
                </span>
                <p className="font-mono-num mt-1 text-2xl font-extrabold text-[#A84E32]">
                  {myFreelancer?.assessmentScore ?? earnedScore} / 10
                </p>
              </div>
              <div>
                <span className="text-xs font-bold text-[#2E2E2E]/70">
                  Converted Rating
                </span>
                <div className="mt-2 flex justify-center">
                  <StarRating
                    rating={myFreelancer?.starRating ?? earnedStars}
                    size="md"
                  />
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/freelancer/dashboard"
                className="editorial-btn-terracotta inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-bold"
              >
                Open Freelancer Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/freelancer/profile?id=${myFreelancer?.id || "fl-current-user"}`}
                className="rounded-sm border border-[#2E2E2E] bg-white px-5 py-3 text-sm font-bold text-[#2E2E2E] hover:bg-[#EADCC8]"
              >
                View Public Profile
              </Link>
              <button
                type="button"
                onClick={() => setStep("profile")}
                className="rounded-sm px-4 py-3 text-sm font-bold text-[#A84E32] hover:underline"
              >
                Edit Profile / Retake Quiz
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
