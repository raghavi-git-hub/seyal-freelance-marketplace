import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Clock, Trash2, UploadCloud, Video } from "lucide-react";
import { AppShell } from "../components/AppShell";
import { ProgressBar, StarRating } from "../components/ui";
import { useApp } from "../context/AppContext";

interface QuestionItem {
  skill: string;
  q: string;
  opts: string[];
  ans: number;
}

const QUESTION_BANK: QuestionItem[] = [
  { skill: "React", q: "What hook manages local state in a React functional component?", opts: ["useEffect", "useState", "useRef", "useMemo"], ans: 1 },
  { skill: "React", q: "What is the purpose of a key prop in React lists?", opts: ["Styling", "Unique identity", "Animation", "SEO"], ans: 1 },
  { skill: "React", q: "Which hook runs side effects after render in React?", opts: ["useState", "useEffect", "useCallback", "useId"], ans: 1 },
  { skill: "Figma", q: "In Figma, which Auto Layout setting makes a child fill its parent width?", opts: ["Fixed", "Hug", "Fill Container", "Absolute"], ans: 2 },
  { skill: "Figma", q: "What are Figma Components used for?", opts: ["Database", "Reusable UI elements", "Hosting", "SEO"], ans: 1 },
  { skill: "CSS", q: "Which CSS layout model is best for 1D row/column alignment?", opts: ["Flexbox", "Float", "Table", "Position"], ans: 0 },
  { skill: "Tailwind CSS", q: "Which Tailwind utility adds rounded 16px corners?", opts: ["rounded-md", "rounded-xl", "rounded-2xl", "rounded-full"], ans: 2 },
  { skill: "TypeScript", q: "In TypeScript, what keyword defines an object shape?", opts: ["interface", "let", "var", "export"], ans: 0 },
  { skill: "JavaScript", q: "Which method converts a JSON string into a JavaScript object?", opts: ["JSON.stringify", "JSON.parse", "Object.keys", "Array.from"], ans: 1 },
  { skill: "HTML", q: "Which UX practice improves form accessibility?", opts: ["Placeholder only", "Explicit <label>", "No focus ring", "Small text"], ans: 1 },
  { skill: "Python", q: "Which keyword defines a function in Python?", opts: ["func", "def", "function", "lambda"], ans: 1 },
  { skill: "Node.js", q: "Which HTTP status code indicates a resource was successfully created?", opts: ["200", "201", "400", "404"], ans: 1 },
  { skill: "SQL", q: "Which SQL clause filters rows before grouping?", opts: ["WHERE", "HAVING", "ORDER BY", "LIMIT"], ans: 0 },
  { skill: "General", q: "What does WCAG AA contrast ratio require for normal text?", opts: ["2.5:1", "3.0:1", "4.5:1", "7.0:1"], ans: 2 },
  { skill: "General", q: "Which tool is used for client-side routing in React?", opts: ["Redux", "React Router", "Axios", "Lodash"], ans: 1 },
];

function pickRandomQuestions(chosenSkills: string[]): QuestionItem[] {
  const skills = chosenSkills.length > 0 ? chosenSkills : ["General"];
  const lower = skills.map((s) => s.toLowerCase());
  const matched = QUESTION_BANK.filter((item) =>
    lower.some((s) => item.skill.toLowerCase().includes(s) || s.includes(item.skill.toLowerCase()))
  );

  // For any custom/typed "Other" skills (or to reach 10 questions), generate skill-specific questions
  const dynamicForSkills: QuestionItem[] = [];
  const templates = [
    (sk: string): QuestionItem => ({
      skill: sk,
      q: `In ${sk}, what is the best practice before delivering work to a client?`,
      opts: ["Skip testing", "Test edge cases & verify requirements", "Hardcode secrets", "Ignore feedback"],
      ans: 1,
    }),
    (sk: string): QuestionItem => ({
      skill: sk,
      q: `When debugging an issue in ${sk}, what should you do first?`,
      opts: ["Reproduce the issue & check logs", "Delete the project", "Guess randomly", "Blame the browser"],
      ans: 0,
    }),
    (sk: string): QuestionItem => ({
      skill: sk,
      q: `How do you keep a ${sk} project maintainable for future updates?`,
      opts: ["Duplicate code everywhere", "Use modular structure & clear naming", "Avoid documentation", "Ignore version control"],
      ans: 1,
    }),
  ];

  let tIdx = 0;
  while (matched.length + dynamicForSkills.length < 10) {
    const sk = skills[(matched.length + dynamicForSkills.length) % skills.length];
    dynamicForSkills.push(templates[tIdx % templates.length](sk));
    tIdx++;
  }

  return [...matched, ...dynamicForSkills].slice(0, 10);
}

export default function FreelancerAssessmentPage() {
  const { freelancerProfile, updateFreelancerProfile } = useApp();
  const navigate = useNavigate();

  const QUESTIONS = useMemo(
    () => pickRandomQuestions(freelancerProfile.techSkills),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(10).fill(null));
  const [submitted, setSubmitted] = useState(freelancerProfile.assessmentScore > 0);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoError, setVideoError] = useState("");

  useEffect(() => {
    if (submitted) return;
    const t = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [submitted]);

  const scoreOutOf10 = submitted
    ? answers.reduce<number>((acc, a, idx) => (a === QUESTIONS[idx].ans ? acc + 1 : acc), 0)
    : freelancerProfile.assessmentScore;

  const stars = scoreOutOf10 / 2;

  const handleFinish = () => {
    const computed = answers.reduce<number>(
      (acc, a, idx) => (a === QUESTIONS[idx].ans ? acc + 1 : acc),
      0
    );
    updateFreelancerProfile({ assessmentScore: computed });
    setSubmitted(true);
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
        setVideoError(
          `Intro video must be between 15 and 30 seconds (yours is ${Math.round(dur)}s).`
        );
        return;
      }
      setVideoError("");
      setVideoUrl(objUrl);
      updateFreelancerProfile({ introVideoName: file.name });
    };
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <AppShell title="Skill Assessment & Intro Video">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Skill Assessment */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-amber-600">
                {freelancerProfile.interest}
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Skill Assessment
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <Clock className="h-3.5 w-3.5 text-amber-500" />
              {mins}:{secs}
            </span>
          </div>

          {!submitted ? (
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Question {current + 1} of 10</span>
                <span>{Math.round(((current + 1) / 10) * 100)}%</span>
              </div>
              <div className="mt-2">
                <ProgressBar value={((current + 1) / 10) * 100} />
              </div>

              <p className="mt-6 text-base font-semibold text-slate-900 dark:text-white">
                {QUESTIONS[current].q}
              </p>

              <div className="mt-4 space-y-2.5">
                {QUESTIONS[current].opts.map((opt, idx) => {
                  const selected = answers[current] === idx;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        const next = [...answers];
                        next[current] = idx;
                        setAnswers(next);
                      }}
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
                {current < 9 ? (
                  <button
                    type="button"
                    onClick={() => setCurrent((c) => Math.min(9, c + 1))}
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
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 text-center dark:border-emerald-800 dark:bg-emerald-950/30">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                Assessment Completed
              </p>
              <div className="mt-2 text-4xl font-bold text-slate-900 dark:text-white">
                {scoreOutOf10} / 10
              </div>
              <div className="mt-2 flex justify-center">
                <StarRating rating={stars} />
              </div>
              <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
                Your platform skill-assessment score has been saved to your profile.
              </p>
            </div>
          )}
        </div>

        {/* Right: Introduction Video */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Video className="h-5 w-5 text-amber-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Introduction Video
            </h2>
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
            <p className="mt-1 text-[11px] text-slate-400">
              15–30 seconds · MP4, WebM or MOV (max 50 MB)
            </p>
            <input
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => handleVideoFile(e.target.files?.[0])}
            />
          </label>

          {videoError && <p className="mt-2 text-xs text-rose-600">{videoError}</p>}

          {(videoUrl || freelancerProfile.introVideoName) && (
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800">
              {videoUrl ? (
                <video src={videoUrl} controls className="w-full rounded-lg" />
              ) : (
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    ▶ {freelancerProfile.introVideoName}
                  </span>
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

          <div className="mt-4 rounded-xl bg-amber-50/70 p-4 text-xs text-slate-700 dark:bg-amber-950/30 dark:text-slate-300">
            <p className="font-semibold text-amber-800 dark:text-amber-300">
              What to cover in 60–90 seconds:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-4">
              <li>Introduce yourself and your location</li>
              <li>Explain your core technical & non-technical skills</li>
              <li>Mention previous client work or standout projects</li>
              <li>Direct clients to your portfolio & profile description</li>
            </ul>
          </div>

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
