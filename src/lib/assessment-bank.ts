export interface AssessmentQuestion {
  id: string;
  skillTag: string;
  question: string;
  options: string[];
  correctIndex: number;
}

const QUESTION_POOL: AssessmentQuestion[] = [
  {
    id: "q-html-1",
    skillTag: "HTML",
    question:
      "Which HTML element is semantically best suited for a primary site navigation block?",
    options: ["<div class='nav'>", "<nav>", "<section>", "<aside>"],
    correctIndex: 1,
  },
  {
    id: "q-html-2",
    skillTag: "HTML",
    question:
      "What attribute ensures an input field must be filled before form submission?",
    options: ["validate", "mandatory", "required", "placeholder"],
    correctIndex: 2,
  },
  {
    id: "q-css-1",
    skillTag: "CSS",
    question:
      "Which CSS property creates space *inside* an element between its content and border?",
    options: ["margin", "gap", "padding", "outline-offset"],
    correctIndex: 2,
  },
  {
    id: "q-css-2",
    skillTag: "CSS",
    question:
      "In Flexbox, which property aligns items along the cross axis (vertically in row direction)?",
    options: ["justify-content", "align-items", "flex-wrap", "order"],
    correctIndex: 1,
  },
  {
    id: "q-js-1",
    skillTag: "JavaScript",
    question:
      "Which array method creates a new array containing only elements that pass a test condition?",
    options: ["map()", "forEach()", "filter()", "reduce()"],
    correctIndex: 2,
  },
  {
    id: "q-js-2",
    skillTag: "JavaScript",
    question:
      "What does the `===` operator check in JavaScript?",
    options: [
      "Value equality with type coercion",
      "Strict equality of both value and type",
      "Reference memory address only",
      "Deep object cloning",
    ],
    correctIndex: 1,
  },
  {
    id: "q-react-1",
    skillTag: "React",
    question:
      "Which React hook should you use to manage local component state in a functional component?",
    options: ["useMemo", "useState", "useRef", "useCallback"],
    correctIndex: 1,
  },
  {
    id: "q-nextjs-1",
    skillTag: "Next.js",
    question:
      "In the Next.js App Router, which directive marks a component that uses interactive browser hooks like useState?",
    options: ['"use server"', '"use client"', '"use static"', '"use edge"'],
    correctIndex: 1,
  },
  {
    id: "q-tailwind-1",
    skillTag: "Tailwind CSS",
    question:
      "Which Tailwind CSS utility class applies a responsive grid with 3 columns on medium screens and up?",
    options: ["md:cols-3", "grid-cols-md-3", "md:grid-cols-3", "flex-3"],
    correctIndex: 2,
  },
  {
    id: "q-java-1",
    skillTag: "Java",
    question:
      "Which keyword prevents a Java class from being subclassed?",
    options: ["static", "private", "final", "abstract"],
    correctIndex: 2,
  },
  {
    id: "q-java-2",
    skillTag: "Java",
    question:
      "Which Java collection guarantees unique elements with O(1) average lookup time?",
    options: ["ArrayList", "LinkedList", "HashSet", "TreeMap"],
    correctIndex: 2,
  },
  {
    id: "q-python-1",
    skillTag: "Python",
    question:
      "Which Python data structure stores immutable ordered sequences?",
    options: ["list", "dict", "set", "tuple"],
    correctIndex: 3,
  },
  {
    id: "q-python-2",
    skillTag: "Python",
    question:
      "What keyword is used to define a generator function that yields values lazily in Python?",
    options: ["return", "yield", "async", "lambda"],
    correctIndex: 1,
  },
  {
    id: "q-node-1",
    skillTag: "Node.js",
    question:
      "Why is Node.js effective for I/O-heavy web APIs?",
    options: [
      "It compiles directly to C++ machine threads per request",
      "It uses a non-blocking, event-driven I/O loop",
      "It disables asynchronous callbacks",
      "It requires no memory allocation",
    ],
    correctIndex: 1,
  },
  {
    id: "q-sql-1",
    skillTag: "SQL",
    question:
      "Which SQL clause filters grouped aggregate results after GROUP BY?",
    options: ["WHERE", "ORDER BY", "HAVING", "DISTINCT"],
    correctIndex: 2,
  },
  {
    id: "q-figma-1",
    skillTag: "Figma",
    question:
      "Which Figma feature allows buttons and cards to resize automatically when text labels change?",
    options: ["Boolean Groups", "Auto Layout", "Smart Selection", "Flatten"],
    correctIndex: 1,
  },
  {
    id: "q-uiux-1",
    skillTag: "UI/UX",
    question:
      "What is the recommended minimum WCAG AA contrast ratio for normal body text?",
    options: ["2.0 : 1", "3.0 : 1", "4.5 : 1", "10.0 : 1"],
    correctIndex: 2,
  },
  {
    id: "q-ai-1",
    skillTag: "AI / ML",
    question:
      "What is the purpose of splitting text into overlapping chunks in a RAG pipeline?",
    options: [
      "To remove punctuation from prompts",
      "To preserve semantic context across chunk boundaries during retrieval",
      "To compress image assets",
      "To bypass model tokenizers",
    ],
    correctIndex: 1,
  },
];

export function generateAssessmentQuestions(
  selectedSkills: string[]
): AssessmentQuestion[] {
  const normalized = selectedSkills.map((s) => s.toLowerCase());

  const matched = QUESTION_POOL.filter((q) =>
    normalized.some(
      (skill) =>
        skill.includes(q.skillTag.toLowerCase()) ||
        q.skillTag.toLowerCase().includes(skill)
    )
  );

  const remaining = QUESTION_POOL.filter(
    (q) => !matched.some((m) => m.id === q.id)
  );

  const combined = [...matched, ...remaining];
  return combined.slice(0, 10);
}

export function scoreToStarRating(scoreOutOf10: number): number {
  const clamped = Math.max(0, Math.min(10, scoreOutOf10));
  return Math.round((clamped / 2) * 2) / 2;
}
