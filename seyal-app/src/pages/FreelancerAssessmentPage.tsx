import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Clock, Trash2, UploadCloud, Video } from "lucide-react";
import { AppShell } from "../components/AppShell";
import { ProgressBar, StarRating } from "../components/ui";
import { useApp } from "../context/AppContext";
import { buildUserAssessmentQuestions, type BankQuestion } from "../data/questionBank";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

export default function FreelancerAssessmentPage() {
  const { freelancerProfile, updateFreelancerProfile } = useApp();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState<BankQuestion[]>([]);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(10).fill(null));
  const [current, setCurrent] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoError, setVideoError] = useState("");

  useEffect(() => {
    const loadOrInit = async () => {
      // Try Supabase first if configured
      if (isSupabaseConfigured) {
        const { data: userData } = await supabase.auth.getUser();
        if (userData.user) {
          const { data: existing } = await supabase
            .from("assessments")
            .select("*")
            .eq("user_id", userData.user.id)
            .maybeSingle();

          if (existing) {
            setQuestions(existing.questions || []);
            setAnswers(existing.answers || Array(10).fill(null));
            setScore(existing.score || 0);
            if (existing.status === "completed") {
              setSubmitted(true);
              updateFreelancerProfile({ assessmentScore: existing.score || 0 });
            }
            return;
          }

          const fresh = buildUserAssessmentQuestions(
            freelancerProfile.techSkills,
            `${userData.user.id}-${Date.now()}`
          );
          setQuestions(fresh);
          await supabase.from("assessments").insert({
            user_id: userData.user.id,
            skills: freelancerProfile.techSkills,
            questions: fresh,
            answers: Array(10).fill(null),
            score: 0,
            status: "in_progress",
          });
          return;
        }
      }

      // Local fallback (resumes same 10 questions if left halfway)
      const localKey = `seyal_assessment_${freelancerProfile.email || "guest"}`;
      const raw = localStorage.getItem(localKey);
      if (raw) {
        const saved = JSON.parse(raw);
        setQuestions(saved.questions);
        setAnswers(saved.answers);
        setScore(saved.score || 0);
        setSubmitted(Boolean(saved.completed));
        return;
      }

      const fresh = buildUserAssessmentQuestions(
        freelancerProfile.techSkills,
        `${freelancerProfile.email || "guest"}-${Math.random()}`
      );
      setQuestions(fresh);
      localStorage.setItem(
        localKey,
        JSON.stringify({ questions: fresh, answers: Array(10).fill(null), score: 0, completed: false })
      );
    };

    loadOrInit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (submitted) return;
    const t = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [submitted]);

  const handleSelectOption = async (optIdx: number) => {
    const next = [...answers];
    next[current] = optIdx;
    setAnswers(next);

    const localKey = `seyal_assessment_${freelancerProfile.email || "guest"}`;
    localStorage.setItem(
      localKey,
      JSON.stringify({ questions, answers: next, score, completed: false })
    );

    if (isSupabaseConfigured) {
      const { data: userData } = await supabase.auth.getUser();
      if (userData.user) {
        await supabase
          .from("assessments")
          .update({ answers: next })
          .eq("user_id", userData.user.id);
      }
    }
  };

  const handleFinish = async () => {
    const computed = questions.reduce<number>(
      (acc, q, idx) => (Number(answers[idx]) === Number(q.correctIndex) ? acc + 1 : acc),
      0
    );
    setScore(computed);
    setSubmitted(true);
    updateFreelancerProfile({ assessmentScore: computed });

    const localKey = `seyal_assessment_${freelancerProfile.email || "guest"}`;
    localStorage.setItem(
      localKey,
      JSON.stringify({ questions, answers, score: computed, completed: true })
    );

    if (isSupabaseConfigured) {
      const { data: userData } = await supabase.auth.getUser();
      if (userData.user) {
        await supabase
          .from("assessments")
          .update({ answers, score: computed, status: "completed", taken_at: new Date().toISOString() })
          .eq("user_id", userData.user.id);
        await supabase
          .from("profiles")
          .update({ assessment_score: computed })
          .eq("id", userData.user.id);
      }
    }
  };

  const handleVideoFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("video/")) {
      setVideoError("Please upload a valid MP4, WebM, or MOV video file.");
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setVideoError("Video must be under 50 MB.");
      return;
    }
    const objUrl = URL.createObjectURL(file);
    const probe = document.createElement("video");
    probe.preload = "metadata";
    probe.src = objUrl;
    probe.onloadedmetadata = () => {
      const dur = probe.duration;
      if (dur < 15 || dur > 30) {
        URL.revokeObjectURL(objUrl);
        setVideoError(`Intro video must be between 15 and 30 seconds (yours is ${Math.round(dur)}s).`);
        return;
      }
      setVideoError("");
      setVideoUrl(objUrl);
      updateFreelancerProfile({ introVideoName: file.name });
    };
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const activeQ = questions[current];

  return (
    <AppShell title="Skill Assessment & Intro Video">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Skill Assessment */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-amber-600">
                {freelancerProfile.techSkills.join(", ") || freelancerProfile.interest}
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Skill Assessment</h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <Clock className="h-3.5 w-3.5 text-amber-500" />
              {mins}:{secs}
            </span>
          </div>

          {!submitted && activeQ ? (
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Question {current + 1} of {questions.length}</span>
                <span>{activeQ.skill} · {activeQ.difficulty}</span>
              </div>
              <div className="mt-2">
                <ProgressBar value={((current + 1) / questions.length) * 100} />
              </div>

              <p className="mt-6 text-base font-semibold text-slate-900 dark:text-white">
                {activeQ.q}
              </p>

              <div className="mt-4 space-y-2.5">
                {activeQ.opts.map((opt, idx) => {
                  const selected = answers[current] === idx;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                        selected
                          ? "border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      <span>{opt}</span>
                      {selected && <CheckCircle2 className="h-4 w-4 text-amber-500" />}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between">
                <button
                  type="button"
                  disabled={current === 0}
                  onClick={() => setCurrent((c) => Math.max(0, c - 1))}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 disabled:opacity-40 dark:border-slate-700"
                >
                  Previous
                </button>
                {current < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrent((c) => Math.min(questions.length - 1, c + 1))}
                    className="rounded-xl bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-amber-500"
                  >
                    Next Question →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinish}
                    className="rounded-xl bg-amber-500 px-5 py-2 text-xs font-semibold text-white hover:bg-amber-600"
                  >
                    Submit Assessment
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 text-center dark:border-emerald-800 dark:bg-emerald-950/30">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  Platform Skill-Assessment Score ({score >= 6 ? "Pass" : "Needs Practice"})
                </p>
                <div className="mt-2 text-4xl font-bold text-slate-900 dark:text-white">
                  {score} / 10
                </div>
                <div className="mt-2 flex justify-center">
                  <StarRating rating={score / 2} />
                </div>
              </div>

              <div className="max-h-60 space-y-2 overflow-y-auto pr-1 text-xs">
                {questions.map((q, idx) => (
                  <div key={q.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50">
                    <p className="font-semibold text-slate-900 dark:text-white">{idx + 1}. {q.q}</p>
                    <p className="mt-1 text-emerald-700 dark:text-emerald-400">
                      Correct: {q.opts[q.correctIndex]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Introduction Video */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Video className="h-5 w-5 text-amber-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Introduction Video</h2>
          </div>

          <label
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleVideoFile(e.dataTransfer.files?.[0]);
            }}
            className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:border-amber-400 dark:border-slate-700 dark:bg-slate-800/50"
          >
            <UploadCloud className="h-8 w-8 text-amber-500" />
            <p className="mt-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
              Drag & drop your intro video, or click to browse
            </p>
            <p className="mt-1 text-[11px] text-slate-400">15–30 seconds · MP4, WebM or MOV (max 50 MB)</p>
            <input type="file" accept="video/*" className="hidden" onChange={(e) => handleVideoFile(e.target.files?.[0])} />
          </label>

          {videoError && <p className="mt-2 text-xs text-rose-600">{videoError}</p>}

          {(videoUrl || freelancerProfile.introVideoName) && (
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800">
              {videoUrl ? (
                <video src={videoUrl} controls className="w-full rounded-lg" />
              ) : (
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-200">▶ {freelancerProfile.introVideoName}</span>
                  <button
                    type="button"
                    onClick={() => updateFreelancerProfile({ introVideoName: null })}
                    className="text-slate-400 hover:text-rose-600"
                    aria-label="Remove video"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => navigate("/review")}
            className="mt-5 w-full rounded-xl bg-amber-500 py-2.5 text-sm font-semibold text-white hover:bg-amber-600"
          >
            Review Profile & Continue →
          </button>
        </div>
      </div>
    </AppShell>
  );
}
