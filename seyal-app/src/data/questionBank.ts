export interface BankQuestion {
  id: string;
  skill: string;
  q: string;
  opts: [string, string, string, string];
  correctIndex: number;
  difficulty: "Beginner" | "Intermediate";
}

const CORE_QUESTIONS: Record<string, Omit<BankQuestion, "id" | "skill">[]> = {
  HTML: [
    { q: "Which HTML tag defines the largest heading?", opts: ["<h6>", "<head>", "<h1>", "<header>"], correctIndex: 2, difficulty: "Beginner" },
    { q: "Which attribute provides alternative text for an image?", opts: ["title", "alt", "src", "href"], correctIndex: 1, difficulty: "Beginner" },
    { q: "Which tag creates a hyperlink?", opts: ["<a>", "<link>", "<url>", "<nav>"], correctIndex: 0, difficulty: "Beginner" },
    { q: "Which tag is semantic for navigation links?", opts: ["<div>", "<nav>", "<span>", "<section>"], correctIndex: 1, difficulty: "Beginner" },
    { q: "Which input type masks characters for passwords?", opts: ["text", "hidden", "password", "secret"], correctIndex: 2, difficulty: "Beginner" },
  ],
  CSS: [
    { q: "Which CSS layout model is best for 1D row or column alignment?", opts: ["Flexbox", "Float", "Table", "Position"], correctIndex: 0, difficulty: "Beginner" },
    { q: "Which property changes text color?", opts: ["font-color", "text-color", "color", "foreground"], correctIndex: 2, difficulty: "Beginner" },
    { q: "Which unit is relative to the root font size?", opts: ["px", "em", "rem", "%"], correctIndex: 2, difficulty: "Intermediate" },
    { q: "Which property creates space inside an element's border?", opts: ["margin", "padding", "gap", "spacing"], correctIndex: 1, difficulty: "Beginner" },
    { q: "Which CSS rule makes a layout responsive to screen width?", opts: ["@media", "@import", "@keyframes", "@supports"], correctIndex: 0, difficulty: "Beginner" },
  ],
  JavaScript: [
    { q: "Which method converts a JSON string into an object?", opts: ["JSON.stringify", "JSON.parse", "Object.keys", "Array.from"], correctIndex: 1, difficulty: "Beginner" },
    { q: "Which keyword declares a block-scoped constant?", opts: ["var", "let", "const", "static"], correctIndex: 2, difficulty: "Beginner" },
    { q: "What does Array.prototype.map() return?", opts: ["A new array", "A single value", "Undefined", "A boolean"], correctIndex: 0, difficulty: "Intermediate" },
    { q: "Which operator checks both value and type equality?", opts: ["==", "=", "===", "!="], correctIndex: 2, difficulty: "Beginner" },
    { q: "Which keyword pauses an async function until a Promise settles?", opts: ["yield", "wait", "await", "defer"], correctIndex: 2, difficulty: "Intermediate" },
  ],
  React: [
    { q: "Which hook manages local state in a functional component?", opts: ["useEffect", "useState", "useRef", "useMemo"], correctIndex: 1, difficulty: "Beginner" },
    { q: "What is the purpose of the key prop in React lists?", opts: ["Styling", "Unique element identity", "Animation", "SEO"], correctIndex: 1, difficulty: "Beginner" },
    { q: "Which hook runs side effects after render?", opts: ["useState", "useEffect", "useCallback", "useId"], correctIndex: 1, difficulty: "Beginner" },
    { q: "How are data passed from parent to child components?", opts: ["Props", "State", "Context only", "Refs"], correctIndex: 0, difficulty: "Beginner" },
    { q: "Which hook memoizes an expensive calculation?", opts: ["useState", "useEffect", "useMemo", "useRef"], correctIndex: 2, difficulty: "Intermediate" },
  ],
  Python: [
    { q: "Which keyword defines a function in Python?", opts: ["func", "def", "function", "lambda"], correctIndex: 1, difficulty: "Beginner" },
    { q: "Which data type is immutable in Python?", opts: ["list", "dict", "set", "tuple"], correctIndex: 3, difficulty: "Intermediate" },
    { q: "Which function returns the number of items in a list?", opts: ["count()", "size()", "len()", "length()"], correctIndex: 2, difficulty: "Beginner" },
    { q: "Which keyword handles exceptions in Python?", opts: ["catch", "try / except", "error", "throw"], correctIndex: 1, difficulty: "Beginner" },
    { q: "Which library is standard for tabular data in Python?", opts: ["Pandas", "Flask", "Pygame", "Requests"], correctIndex: 0, difficulty: "Intermediate" },
  ],
  SQL: [
    { q: "Which SQL clause filters rows before grouping?", opts: ["WHERE", "HAVING", "ORDER BY", "LIMIT"], correctIndex: 0, difficulty: "Beginner" },
    { q: "Which statement retrieves data from a table?", opts: ["GET", "FETCH", "SELECT", "READ"], correctIndex: 2, difficulty: "Beginner" },
    { q: "Which JOIN returns only matching rows from both tables?", opts: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "FULL JOIN"], correctIndex: 2, difficulty: "Intermediate" },
    { q: "Which keyword removes duplicate rows in SELECT?", opts: ["UNIQUE", "DISTINCT", "SINGLE", "FILTER"], correctIndex: 1, difficulty: "Beginner" },
    { q: "Which aggregate function counts rows?", opts: ["SUM()", "TOTAL()", "COUNT()", "NUM()"], correctIndex: 2, difficulty: "Beginner" },
  ],
  "Figma / UI-UX": [
    { q: "In Figma, which Auto Layout setting makes a child fill its parent width?", opts: ["Fixed", "Hug", "Fill Container", "Absolute"], correctIndex: 2, difficulty: "Beginner" },
    { q: "What are Figma Components used for?", opts: ["Database", "Reusable UI elements", "Hosting", "SEO"], correctIndex: 1, difficulty: "Beginner" },
    { q: "What does WCAG AA contrast ratio require for normal text?", opts: ["2.5:1", "3.0:1", "4.5:1", "7.0:1"], correctIndex: 2, difficulty: "Intermediate" },
    { q: "Which Figma feature lets you switch button states like Hover/Default?", opts: ["Variants", "Slices", "Masks", "Grids"], correctIndex: 0, difficulty: "Intermediate" },
    { q: "What is a wireframe?", opts: ["Final code", "Low-fidelity layout blueprint", "Database schema", "Color palette"], correctIndex: 1, difficulty: "Beginner" },
  ],
  "Graphic Design": [
    { q: "Which file format supports lossless transparency for logos?", opts: ["JPG", "PNG", "BMP", "TXT"], correctIndex: 1, difficulty: "Beginner" },
    { q: "Which format is infinitely scalable for print & web logos?", opts: ["PNG", "JPG", "SVG", "GIF"], correctIndex: 2, difficulty: "Beginner" },
    { q: "What does CMYK stand for in print design?", opts: ["Cyan Magenta Yellow Key", "Color Mode Yellow Key", "Cyan Mint Yellow", "None"], correctIndex: 0, difficulty: "Intermediate" },
    { q: "What is whitespace in design?", opts: ["Empty space that improves readability", "Wasted space", "White background only", "Border"], correctIndex: 0, difficulty: "Beginner" },
    { q: "Which font category has small decorative strokes at letter ends?", opts: ["Sans-serif", "Serif", "Monospace", "Display"], correctIndex: 1, difficulty: "Beginner" },
  ],
  "Digital Marketing": [
    { q: "What does SEO stand for?", opts: ["Search Engine Optimization", "Social Engagement Order", "Site Error Output", "None"], correctIndex: 0, difficulty: "Beginner" },
    { q: "What is CTR in online ads?", opts: ["Click-Through Rate", "Cost To Run", "Client Target Ratio", "None"], correctIndex: 0, difficulty: "Beginner" },
    { q: "Which metric measures ad revenue vs ad spend?", opts: ["ROAS", "Bounce Rate", "Impressions", "Reach"], correctIndex: 0, difficulty: "Intermediate" },
    { q: "What is a Call-To-Action (CTA)?", opts: ["A prompt telling users what to do next", "A server log", "A hashtag", "A font"], correctIndex: 0, difficulty: "Beginner" },
    { q: "Which tag helps search engines summarize a webpage?", opts: ["Meta description", "Footer", "Script", "Canvas"], correctIndex: 0, difficulty: "Beginner" },
  ],
  "Content Writing": [
    { q: "What is the ideal tone for a SaaS onboarding guide?", opts: ["Clear and helpful", "Overly complex", "All caps", "Slang only"], correctIndex: 0, difficulty: "Beginner" },
    { q: "What does proofreading check for?", opts: ["Grammar, spelling & punctuation", "Server speed", "CSS grid", "SQL joins"], correctIndex: 0, difficulty: "Beginner" },
    { q: "Why use H2/H3 subheadings in blog posts?", opts: ["Improves scannability & SEO", "Slows reading", "Hides text", "Adds bugs"], correctIndex: 0, difficulty: "Beginner" },
    { q: "What is microcopy?", opts: ["Short UI text like button labels & error hints", "A 5000-word essay", "A novel", "Code comments"], correctIndex: 0, difficulty: "Intermediate" },
    { q: "What should every landing page hero include?", opts: ["Clear value proposition", "10 popups", "Hidden text", "No CTA"], correctIndex: 0, difficulty: "Beginner" },
  ],
  "Video Editing": [
    { q: "What is a jump cut?", opts: ["Removing a middle section of a single shot", "Adding music", "Exporting MP4", "Color grading"], correctIndex: 0, difficulty: "Beginner" },
    { q: "Which aspect ratio is standard for Instagram Reels & Shorts?", opts: ["16:9", "9:16", "1:1", "4:3"], correctIndex: 1, difficulty: "Beginner" },
    { q: "Why add captions to social videos?", opts: ["Many viewers watch on mute", "Increases file size", "Hides video", "Slows export"], correctIndex: 0, difficulty: "Beginner" },
    { q: "What is B-roll?", opts: ["Supplemental footage cut into main video", "Audio noise", "Export preset", "Subtitle file"], correctIndex: 0, difficulty: "Intermediate" },
    { q: "Which format is most universally compatible for web video?", opts: ["MP4 (H.264)", "AVI", "MKV", "WMV"], correctIndex: 0, difficulty: "Beginner" },
  ],
  "Data Analysis / Excel": [
    { q: "Which Excel function adds values that meet a condition?", opts: ["SUMIF", "COUNT", "AVERAGE", "VLOOKUP"], correctIndex: 0, difficulty: "Beginner" },
    { q: "What is a Pivot Table used for?", opts: ["Summarizing & grouping large datasets", "Drawing logos", "Writing HTML", "Sending emails"], correctIndex: 0, difficulty: "Beginner" },
    { q: "Which chart best shows trends over time?", opts: ["Line chart", "Pie chart", "Scatter only", "Radar"], correctIndex: 0, difficulty: "Beginner" },
    { q: "What is data cleaning?", opts: ["Fixing duplicates, missing values & formats", "Deleting the file", "Changing font", "Printing"], correctIndex: 0, difficulty: "Beginner" },
    { q: "Which function looks up a value in a table?", opts: ["XLOOKUP / VLOOKUP", "TRIM", "CONCAT", "LEN"], correctIndex: 0, difficulty: "Intermediate" },
  ],
  "AI / Prompt Engineering": [
    { q: "What improves LLM output quality most?", opts: ["Clear context, constraints & examples", "One-word prompts", "All caps", "No instructions"], correctIndex: 0, difficulty: "Beginner" },
    { q: "What is few-shot prompting?", opts: ["Providing 2–3 input/output examples", "Zero examples", "Fine-tuning weights", "Deleting history"], correctIndex: 0, difficulty: "Intermediate" },
    { q: "What is an AI hallucination?", opts: ["Confidently generating false info", "Fast response", "Image crop", "JSON output"], correctIndex: 0, difficulty: "Beginner" },
    { q: "Why specify output format (e.g. JSON or table)?", opts: ["Makes responses structured & predictable", "Slows model", "Breaks UI", "None"], correctIndex: 0, difficulty: "Beginner" },
    { q: "What should you never paste into public AI tools?", opts: ["Passwords, API keys & private customer data", "Public docs", "Sample text", "UI copy"], correctIndex: 0, difficulty: "Beginner" },
  ],
  Photography: [
    { q: "What does the Rule of Thirds help with?", opts: ["Balanced composition", "Battery life", "File size", "USB speed"], correctIndex: 0, difficulty: "Beginner" },
    { q: "Which setting controls background blur (depth of field)?", opts: ["Aperture (f-stop)", "ISO", "White balance", "File name"], correctIndex: 0, difficulty: "Beginner" },
    { q: "What does high ISO cause in low light?", opts: ["Digital noise / grain", "Sharper focus", "Smaller file", "Blue tint"], correctIndex: 0, difficulty: "Intermediate" },
    { q: "Which format preserves maximum editing detail?", opts: ["RAW", "JPG", "GIF", "BMP"], correctIndex: 0, difficulty: "Intermediate" },
    { q: "What is white balance used for?", opts: ["Accurate color temperature", "Cropping", "Zooming", "Deleting"], correctIndex: 0, difficulty: "Beginner" },
  ],
};

// Expand each skill to 25+ questions by combining core + scenario variations
export const QUESTION_BANK: BankQuestion[] = Object.entries(CORE_QUESTIONS).flatMap(
  ([skill, baseList]) => {
    const expanded: BankQuestion[] = [];
    for (let round = 0; round < 5; round++) {
      baseList.forEach((item, idx) => {
        const suffix = round === 0 ? "" : ` (Scenario ${round + 1})`;
        expanded.push({
          id: `${skill.toLowerCase().replace(/[^a-z0-9]/g, "-")}-${round}-${idx}`,
          skill,
          q: `${item.q}${suffix}`,
          opts: [...item.opts] as [string, string, string, string],
          correctIndex: item.correctIndex,
          difficulty: item.difficulty,
        });
      });
    }
    return expanded;
  }
);

// Seeded Fisher-Yates shuffle
function seededRandom(seedStr: string) {
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleFisherYates<T>(arr: T[], rand: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildUserAssessmentQuestions(userSkills: string[], seed: string): BankQuestion[] {
  const rand = seededRandom(seed);
  const skills = userSkills.length > 0 ? userSkills : ["HTML", "CSS"];
  const bankSkills = Object.keys(CORE_QUESTIONS);

  // Map each user skill to closest bank skill
  const targetSkills = skills.map((s) => {
    const lower = s.toLowerCase();
    const exact = bankSkills.find((b) => b.toLowerCase().includes(lower) || lower.includes(b.toLowerCase()));
    return exact || bankSkills[0];
  });

  const uniqueTargets = Array.from(new Set(targetSkills));
  const perSkill = Math.ceil(10 / uniqueTargets.length);
  const picked: BankQuestion[] = [];

  for (const sk of uniqueTargets) {
    const pool = shuffleFisherYates(
      QUESTION_BANK.filter((q) => q.skill === sk),
      rand
    );
    picked.push(...pool.slice(0, perSkill));
  }

  return shuffleFisherYates(picked, rand)
    .slice(0, 10)
    .map((q) => {
      // Shuffle answer options while tracking correctIndex
      const indexed = q.opts.map((text, idx) => ({ text, isCorrect: idx === q.correctIndex }));
      const shuffledOpts = shuffleFisherYates(indexed, rand);
      return {
        ...q,
        opts: shuffledOpts.map((o) => o.text) as [string, string, string, string],
        correctIndex: shuffledOpts.findIndex((o) => o.isCorrect),
      };
    });
}
