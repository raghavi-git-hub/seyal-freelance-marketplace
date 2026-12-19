import type { FreelancerRecord } from "./seyal-types";

export interface VoiceIntentResult {
  rawTranscript: string;
  correctedQuery: string;
  maxBudget: number | null;
  detectedSkills: string[];
  detectedLocation: string | null;
  useCurrentArea: boolean;
  scopeSummary: string;
  correctionsApplied: string[];
}

const TYPO_REPLACEMENTS: Array<[RegExp, string, string]> = [
  [/\bbudjet\b|\bbujet\b|\bbudgeted\b/gi, "budget", "budjet → budget"],
  [/\bwith\s+in\b/gi, "within", "with in → within"],
  [/\bdis\b/gi, "this", "dis → this"],
  [/\bdat\b/gi, "that", "dat → that"],
  [/\blog\s+in\b|\bloggin\b|\blogn\b/gi, "login", "loggin/log in → login"],
  [/\bwebsit\b|\bweb\s*site\b/gi, "website", "websit → website"],
  [/\bchenai\b|\bchannai\b/gi, "Chennai", "chenai → Chennai"],
  [/\bbanglore\b|\bbangalore\b/gi, "Bengaluru", "banglore → Bengaluru"],
  [/\bcoimbator\b/gi, "Coimbatore", "coimbator → Coimbatore"],
  [/\bhyderbad\b/gi, "Hyderabad", "hyderbad → Hyderabad"],
  [/\breact\s*js\b/gi, "React", "react js → React"],
  [/\bpyton\b/gi, "Python", "pyton → Python"],
  [/\bjavva\b/gi, "Java", "javva → Java"],
  [/\bui\s*ux\b/gi, "UI/UX", "ui ux → UI/UX"],
  [/\bfive\s+hundred\b/gi, "500", "five hundred → 500"],
  [/\bone\s+thousand\b/gi, "1000", "one thousand → 1000"],
  [/\btwo\s+thousand\b/gi, "2000", "two thousand → 2000"],
  [/\bfive\s+thousand\b/gi, "5000", "five thousand → 5000"],
  [/\bten\s+thousand\b/gi, "10000", "ten thousand → 10000"],
];

const KNOWN_SKILLS = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Java",
  "Python",
  "Node.js",
  "SQL",
  "Figma",
  "UI/UX",
];

const KNOWN_LOCATIONS = [
  "Chennai",
  "Bengaluru",
  "Coimbatore",
  "Hyderabad",
  "Remote",
];

export function parseVoiceRequirement(
  rawTranscript: string,
  clientCurrentArea: string
): VoiceIntentResult {
  let corrected = rawTranscript.trim();
  const correctionsApplied: string[] = [];

  for (const [pattern, replacement, label] of TYPO_REPLACEMENTS) {
    if (pattern.test(corrected)) {
      corrected = corrected.replace(pattern, replacement);
      correctionsApplied.push(label);
    }
  }

  // Clean extra spaces and basic grammar polish
  corrected = corrected
    .replace(/\s+/g, " ")
    .replace(/\bneed only a\b/gi, "need only a")
    .trim();

  // Extract budget (e.g., "budget 500", "under 1000", "500 rs", "₹500", "5k")
  let maxBudget: number | null = null;
  const kMatch = corrected.match(/\b(\d+(?:\.\d+)?)\s*k\b/i);
  const numMatch = corrected.match(
    /(?:budget|under|max|below|around|for|₹|\$)?\s*(\d{3,6})\b/i
  );
  if (kMatch) {
    maxBudget = Math.round(Number(kMatch[1]) * 1000);
  } else if (numMatch) {
    maxBudget = Number(numMatch[1]);
  }

  // Detect skills + infer skills from common scopes like "login page"
  const detectedSkills = KNOWN_SKILLS.filter((skill) =>
    corrected.toLowerCase().includes(skill.toLowerCase())
  );

  let scopeSummary = "General Project";
  if (/login\s*page|auth|sign\s*in|register/i.test(corrected)) {
    scopeSummary = "Login / Auth UI Page";
    if (detectedSkills.length === 0) {
      detectedSkills.push("HTML", "CSS", "JavaScript");
    }
  } else if (/landing\s*page|portfolio|website/i.test(corrected)) {
    scopeSummary = "Responsive Website / Landing Page";
    if (detectedSkills.length === 0) {
      detectedSkills.push("HTML", "CSS", "React");
    }
  } else if (/backend|api|java|python|database/i.test(corrected)) {
    scopeSummary = "Backend & API Development";
  } else if (/design|figma|ui|ux|logo/i.test(corrected)) {
    scopeSummary = "UI/UX & Visual Design";
  }

  // Detect area intent
  const useCurrentArea =
    /within\s+this\s+area|near\s+me|local\s+area|same\s+area|my\s+area|nearby/i.test(
      corrected
    );

  const explicitLocation =
    KNOWN_LOCATIONS.find((loc) =>
      corrected.toLowerCase().includes(loc.toLowerCase())
    ) ?? null;

  const detectedLocation = explicitLocation
    ? explicitLocation
    : useCurrentArea
      ? clientCurrentArea
      : null;

  return {
    rawTranscript,
    correctedQuery: corrected,
    maxBudget,
    detectedSkills,
    detectedLocation,
    useCurrentArea,
    scopeSummary,
    correctionsApplied,
  };
}

export function filterFreelancersBySmartSearch(
  freelancers: FreelancerRecord[],
  intent: VoiceIntentResult | null,
  selectedLocation: string,
  textFilter: string
): FreelancerRecord[] {
  const effectiveLocation =
    intent?.detectedLocation || (selectedLocation !== "All" ? selectedLocation : null);
  const query = textFilter.trim().toLowerCase();

  return freelancers
    .filter((fl) => {
      if (effectiveLocation && effectiveLocation !== "All") {
        if (fl.location.toLowerCase() !== effectiveLocation.toLowerCase()) {
          return false;
        }
      }

      if (intent?.maxBudget !== null && intent?.maxBudget !== undefined) {
        if (fl.minProjectPrice > intent.maxBudget) {
          return false;
        }
      }

      if (intent && intent.detectedSkills.length > 0) {
        const hasSkill = intent.detectedSkills.some((reqSkill) =>
          fl.skills.some(
            (s) =>
              s.toLowerCase().includes(reqSkill.toLowerCase()) ||
              reqSkill.toLowerCase().includes(s.toLowerCase())
          )
        );
        if (!hasSkill) return false;
      }

      if (query && !intent) {
        const matchesText =
          fl.name.toLowerCase().includes(query) ||
          fl.headline.toLowerCase().includes(query) ||
          fl.bio.toLowerCase().includes(query) ||
          fl.location.toLowerCase().includes(query) ||
          fl.skills.some((s) => s.toLowerCase().includes(query));
        if (!matchesText) return false;
      }

      return true;
    })
    .sort((a, b) => b.starRating - a.starRating);
}
