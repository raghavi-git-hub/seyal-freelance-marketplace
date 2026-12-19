"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  Award,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  MapPin,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Upload,
  Video,
  X,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useSeyal } from "@/components/SeyalProvider";
import { StarRating } from "@/components/StarRating";
import type { PaymentRecord } from "@/lib/seyal-types";

export function FreelancerProfileClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    isPreviewAccount,
    freelancers,
    myFreelancer,
    saveMyFreelancer,
    ensureThreadForFreelancer,
    allocateWorkWithPayment,
  } = useSeyal();

  const withPreview = (path: string) =>
    isPreviewAccount
      ? `${path}${path.includes("?") ? "&" : "?"}account=preview`
      : path;

  const requestedId = searchParams.get("id");
  const activeFreelancer =
    freelancers.find((f) => f.id === requestedId) ||
    myFreelancer ||
    freelancers[0];

  const [selectedPackageIdx, setSelectedPackageIdx] = useState(0);
  const activePackage =
    activeFreelancer.packages?.[selectedPackageIdx] ||
    activeFreelancer.packages?.[0] || {
      tier: "Basic" as const,
      price: activeFreelancer.minProjectPrice,
      deliveryDays: 2,
      revisions: "2 Revisions",
      includes: "Focused deliverable",
    };

  const [hireModalOpen, setHireModalOpen] = useState(false);
  const [projectTitle, setProjectTitle] = useState(
    `${activePackage.tier} Package — ${activeFreelancer.headline}`
  );
  const [offerAmount, setOfferAmount] = useState(String(activePackage.price));
  const [payMethod, setPayMethod] = useState<PaymentRecord["method"]>("UPI");
  const [hireSuccess, setHireSuccess] = useState(false);

  const handleOpenChat = () => {
    const threadId = ensureThreadForFreelancer(activeFreelancer);
    router.push(withPreview(`/messages?thread=${threadId}`));
  };

  const handleConfirmHire = (e: React.FormEvent) => {
    e.preventDefault();
    allocateWorkWithPayment(
      activeFreelancer,
      projectTitle.trim() || "Direct Project Milestone",
      Math.max(100, Number(offerAmount) || activePackage.price),
      payMethod
    );
    setHireSuccess(true);
  };

  const initials = activeFreelancer.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar variant="workspace" accent="teal" />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Quick Talent Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2E2E2E]/60">
            Profiles:
          </span>
          {freelancers.map((fl) => (
            <Link
              key={fl.id}
              href={withPreview(`/freelancer/profile?id=${fl.id}`)}
              className={`border border-[#2E2E2E] px-3.5 py-1.5 text-xs font-bold transition ${
                fl.id === activeFreelancer.id
                  ? "bg-[#2E2E2E] text-[#F7F2E8] shadow-[2px_2px_0_#D98B6B]"
                  : "bg-[#FBF8F1] text-[#2E2E2E] hover:bg-[#EADCC8]"
              }`}
            >
              {fl.name} ({fl.starRating.toFixed(1)}★)
            </Link>
          ))}
        </div>

        {/* Editorial Profile Hero Banner */}
        <section className="overflow-hidden border border-[#2E2E2E] bg-[#FBF8F1]">
          <div className="relative h-24 border-b border-[#2E2E2E] bg-[#D98B6B] sm:h-28">
            <div className="absolute right-6 top-4 flex items-center gap-2 border border-[#2E2E2E] bg-[#FBF8F1] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#2E2E2E] shadow-[2px_2px_0_#2E2E2E]">
              <Sparkles className="h-3 w-3 text-[#A84E32]" />
              Verified Talent
            </div>
          </div>

          <div className="px-6 pb-7 sm:px-8">
            <div className="-mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="flex items-end gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden border-2 border-[#2E2E2E] bg-[#A7B89F] shadow-[3px_3px_0_#2E2E2E]">
                  {activeFreelancer.avatarImage ? (
                    <Image
                      src={activeFreelancer.avatarImage}
                      alt={activeFreelancer.name}
                      fill
                      className="object-cover grayscale contrast-110"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-2xl font-bold text-[#2E2E2E]">
                      {initials}
                    </div>
                  )}
                </div>

                <div className="pb-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl font-bold text-[#2E2E2E] sm:text-3xl">
                      {activeFreelancer.name}
                    </h1>
                    <span className="border border-[#2E2E2E]/30 bg-[#A7B89F]/55 px-2.5 py-0.5 text-xs font-bold text-[#2E2E2E]">
                      {activeFreelancer.tierLabel}
                    </span>
                    {activeFreelancer.isCurrentUser && (
                      <span className="border border-[#2E2E2E] bg-[#EADCC8] px-2.5 py-0.5 text-[11px] font-bold text-[#2E2E2E]">
                        Your Profile
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-[#2E2E2E]/80">
                    {activeFreelancer.headline}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleOpenChat}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#2E2E2E] bg-white px-4 py-2.5 text-xs font-bold text-[#2E2E2E] hover:bg-[#EADCC8]"
                >
                  <MessageSquare className="h-4 w-4 text-[#A84E32]" />
                  Direct Chat
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProjectTitle(
                      `${activePackage.tier} Package — ${activePackage.includes}`
                    );
                    setOfferAmount(String(activePackage.price));
                    setHireSuccess(false);
                    setHireModalOpen(true);
                  }}
                  className="editorial-btn-primary inline-flex items-center gap-1.5 rounded-sm px-5 py-2.5 text-xs font-bold"
                >
                  <CreditCard className="h-4 w-4" />
                  Order {activePackage.tier} (₹
                  {activePackage.price.toLocaleString("en-IN")})
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#2E2E2E]/20 pt-4 text-xs text-[#2E2E2E]/80">
              <div className="inline-flex items-center gap-2 border border-[#2E2E2E]/30 bg-[#EADCC8] px-3 py-1">
                <Award className="h-3.5 w-3.5 text-[#A84E32]" />
                <StarRating
                  rating={activeFreelancer.starRating}
                  scoreOutOf10={activeFreelancer.assessmentScore}
                  size="md"
                />
              </div>
              <span className="inline-flex items-center gap-1 font-semibold">
                <MapPin className="h-4 w-4 text-[#A84E32]" />
                {activeFreelancer.location}
              </span>
              <span className="font-medium">{activeFreelancer.tierDetail}</span>
              <span className="font-mono-num ml-auto font-bold text-[#2E2E2E]">
                ₹{activeFreelancer.hourlyRate}/hr &bull; Packages from ₹
                {activeFreelancer.minProjectPrice.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </section>

        {/* Intro Video Reel + 3-Tier Service Packages + Description & Portfolio */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Instagram-style Intro Video Reel in Editorial Frame */}
          <div className="lg:col-span-4">
            <section className="border border-[#2E2E2E] bg-[#EADCC8] p-5">
              <div className="flex items-center justify-between">
                <h2 className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E2E2E]">
                  <Video className="h-4 w-4 text-[#A84E32]" />
                  Intro Video Pitch
                </h2>
                <span className="border border-[#2E2E2E] bg-[#D98B6B] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#2E2E2E]">
                  Reel
                </span>
              </div>

              <div className="mt-3 overflow-hidden border-2 border-[#2E2E2E] bg-[#2E2E2E] text-[#F7F2E8] shadow-[3px_3px_0_#2E2E2E]">
                {activeFreelancer.introVideoUrl ? (
                  <video
                    src={activeFreelancer.introVideoUrl}
                    controls
                    playsInline
                    className="aspect-[9/12] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[9/12] flex-col justify-between bg-gradient-to-br from-[#2E2E2E] via-[#4A3B36] to-[#A84E32] p-5">
                    <div className="flex items-center justify-between">
                      <span className="border border-[#F7F2E8]/40 bg-black/25 px-2.5 py-1 text-[10px] font-bold uppercase">
                        Personal Intro Pitch
                      </span>
                      <Video className="h-4 w-4 text-[#D98B6B]" />
                    </div>

                    <div>
                      <p className="font-display text-lg font-bold">
                        {activeFreelancer.name}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#F7F2E8]/90">
                        &ldquo;{activeFreelancer.introVideoCaption}&rdquo;
                      </p>
                      <p className="mt-3 text-[11px] font-bold text-[#EADCC8]">
                        &darr; Check description &amp; portfolio below
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {(activeFreelancer.isCurrentUser ||
                myFreelancer?.id === activeFreelancer.id) && (
                <div className="mt-3 border border-[#2E2E2E] bg-[#FBF8F1] p-3">
                  <p className="text-[11px] font-bold text-[#2E2E2E]">
                    {activeFreelancer.introVideoUrl
                      ? "Update your personal intro video:"
                      : "Upload a video of yourself for clients:"}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <label className="editorial-btn-primary inline-flex cursor-pointer items-center gap-1.5 rounded-sm px-3 py-1.5 text-[11px] font-bold">
                      <Upload className="h-3.5 w-3.5" />
                      {activeFreelancer.introVideoUrl
                        ? "Replace My Video"
                        : "Upload My Video"}
                      <input
                        type="file"
                        accept="video/*"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          if (file.size <= 4 * 1024 * 1024) {
                            const reader = new FileReader();
                            reader.onload = () => {
                              if (typeof reader.result === "string") {
                                saveMyFreelancer({
                                  ...activeFreelancer,
                                  introVideoUrl: reader.result,
                                });
                              }
                            };
                            reader.readAsDataURL(file);
                          } else {
                            saveMyFreelancer({
                              ...activeFreelancer,
                              introVideoUrl: URL.createObjectURL(file),
                            });
                          }
                        }}
                      />
                    </label>
                    <Link
                      href={withPreview("/freelancer/onboarding")}
                      className="rounded-sm border border-[#2E2E2E] bg-white px-3 py-1.5 text-[11px] font-bold text-[#2E2E2E] hover:bg-[#EADCC8]"
                    >
                      Record via Camera
                    </Link>
                  </div>
                </div>
              )}

              <div className="mt-3 border border-[#2E2E2E] bg-[#FBF8F1] p-3">
                <p className="font-display text-sm font-bold text-[#2E2E2E]">
                  {activeFreelancer.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#2E2E2E]/80">
                  &ldquo;{activeFreelancer.introVideoCaption}&rdquo;
                </p>
                <p className="mt-2 text-[11px] font-bold text-[#A84E32]">
                  &darr; Check description &amp; portfolio below
                </p>
              </div>
            </section>
          </div>

          {/* Right: Fiverr 3-Tier Packages + Description + Portfolio */}
          <div className="space-y-6 lg:col-span-8">
            <section className="border border-[#2E2E2E] bg-[#FBF8F1] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-[#2E2E2E]">
                  Service Packages
                </h2>
                <span className="border border-[#2E2E2E]/30 bg-[#A7B89F]/50 px-3 py-1 text-[11px] font-bold text-[#2E2E2E]">
                  3 Fixed-Price Tiers
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 border border-[#2E2E2E] bg-[#EADCC8] p-1.5">
                {(activeFreelancer.packages || []).map((pkg, idx) => (
                  <button
                    key={pkg.tier}
                    type="button"
                    onClick={() => setSelectedPackageIdx(idx)}
                    className={`py-2.5 text-xs font-bold transition ${
                      selectedPackageIdx === idx
                        ? "bg-[#2E2E2E] text-[#F7F2E8]"
                        : "text-[#2E2E2E] hover:bg-[#FBF8F1]/60"
                    }`}
                  >
                    {pkg.tier} &bull; ₹{pkg.price.toLocaleString("en-IN")}
                  </button>
                ))}
              </div>

              <div className="mt-4 border border-[#2E2E2E] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-lg font-bold text-[#2E2E2E]">
                    {activePackage.tier} Package
                  </span>
                  <span className="font-mono-num text-2xl font-bold text-[#A84E32]">
                    ₹{activePackage.price.toLocaleString("en-IN")}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#2E2E2E]/85">
                  {activePackage.includes}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#2E2E2E]/80">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#4B5D44]" />
                    {activePackage.deliveryDays}-day delivery
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <RefreshCw className="h-3.5 w-3.5 text-[#4B5D44]" />
                    {activePackage.revisions}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setProjectTitle(
                      `${activePackage.tier} Package — ${activePackage.includes}`
                    );
                    setOfferAmount(String(activePackage.price));
                    setHireSuccess(false);
                    setHireModalOpen(true);
                  }}
                  className="editorial-btn-terracotta mt-4 w-full rounded-sm py-3 text-xs font-bold"
                >
                  Continue with {activePackage.tier} (₹
                  {activePackage.price.toLocaleString("en-IN")})
                </button>
              </div>
            </section>

            <section className="border border-[#2E2E2E] bg-[#FBF8F1] p-6">
              <h2 className="text-xl font-bold text-[#2E2E2E]">
                Description &amp; Verified Skills
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#2E2E2E]/85">
                {activeFreelancer.bio}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeFreelancer.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#2E2E2E]/30 bg-white px-3 py-1 text-xs font-semibold text-[#2E2E2E]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            <section className="border border-[#2E2E2E] bg-[#FBF8F1] p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#2E2E2E]">
                  Portfolio &amp; Past Client Work
                </h2>
                <a
                  href={activeFreelancer.portfolioLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#A84E32] hover:underline"
                >
                  Portfolio Link
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-4 overflow-hidden border border-[#2E2E2E] bg-white">
                <div className="relative aspect-video w-full border-b border-[#2E2E2E] bg-[#EADCC8]">
                  <Image
                    src={activeFreelancer.portfolioImage}
                    alt={activeFreelancer.portfolioTitle}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold text-[#2E2E2E]">
                    {activeFreelancer.portfolioTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#2E2E2E]/80">
                    {activeFreelancer.portfolioSummary}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                {activeFreelancer.pastProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="flex items-center justify-between border border-[#2E2E2E]/30 bg-white px-4 py-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#2E2E2E]">{proj.title}</p>
                      <p className="text-[#2E2E2E]/70">
                        {proj.clientName} &bull; {proj.completedAt}
                      </p>
                    </div>
                    <span className="font-mono-num font-bold text-[#4B5D44]">
                      ₹{proj.amount.toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Client Allocate Work & Payment Modal */}
      {hireModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E2E2E]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md border-2 border-[#2E2E2E] bg-[#FBF8F1] p-6 shadow-[6px_6px_0_#2E2E2E]">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#2E2E2E]">
                Order from {activeFreelancer.name}
              </h2>
              <button
                type="button"
                onClick={() => setHireModalOpen(false)}
                className="p-1 text-[#2E2E2E]/60 hover:text-[#2E2E2E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {hireSuccess ? (
              <div className="mt-4 border border-[#2E2E2E] bg-[#E7EDE4] p-5 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-[#4B5D44]" />
                <p className="mt-2 text-sm font-bold text-[#2E2E2E]">
                  Order Funded &amp; Work Allocated!
                </p>
                <p className="mt-1 text-xs text-[#2E2E2E]/80">
                  ₹{Number(offerAmount).toLocaleString("en-IN")} funded via{" "}
                  {payMethod}. Direct chat opened with {activeFreelancer.name}.
                </p>
                <div className="mt-4 flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={handleOpenChat}
                    className="editorial-btn-primary rounded-sm px-4 py-2 text-xs font-bold"
                  >
                    Open Direct Chat
                  </button>
                  <button
                    type="button"
                    onClick={() => setHireModalOpen(false)}
                    className="rounded-sm border border-[#2E2E2E] bg-white px-4 py-2 text-xs font-bold text-[#2E2E2E]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirmHire} className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="hire-title"
                    className="block text-xs font-bold text-[#2E2E2E]"
                  >
                    Package / Deliverable Title
                  </label>
                  <input
                    id="hire-title"
                    type="text"
                    required
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                    className="mt-1 w-full border border-[#2E2E2E] bg-white px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="hire-amount"
                    className="block text-xs font-bold text-[#2E2E2E]"
                  >
                    Milestone Payment (₹)
                  </label>
                  <input
                    id="hire-amount"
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
                    Client Payment Method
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
                  Escrow-protected UI: funds release only when you approve.
                </div>
                <button
                  type="submit"
                  className="editorial-btn-primary w-full rounded-sm py-2.5 text-sm font-bold"
                >
                  Confirm &amp; Pay ₹
                  {Number(offerAmount || 0).toLocaleString("en-IN")}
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
