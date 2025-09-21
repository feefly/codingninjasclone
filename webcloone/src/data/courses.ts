export type CurriculumSection = {
  title: string;
  items: string[];
};

export type Mentor = {
  name: string;
  title: string;
};

export type Course = {
  id: string;
  title: string;
  subtitle?: string;
  track: "dsa" | "web" | "ml" | "system-design";
  level: "beginner" | "intermediate" | "advanced";
  rating: number;
  lessons: number;
  mentor: string;
  durationWeeks: number;
  description?: string;
  curriculum?: CurriculumSection[];
  mentors?: Mentor[];
};

export const courses: Course[] = [
  {
    id: "web-genai",
    title: "Full Stack Web Development with GenAI",
    track: "web",
    level: "intermediate",
    rating: 4.8,
    lessons: 120,
    mentor: "Mentor A",
    durationWeeks: 24,
    subtitle: "MERN stack + AI‑assisted development",
    description:
      "Choose MERN and build production projects with AI‑assisted workflows, from fundamentals to deployment.",
    curriculum: [
      { title: "Web Fundamentals", items: ["HTML & CSS", "JavaScript", "TypeScript"] },
      { title: "Frontend", items: ["React", "Next.js", "State Management"] },
      { title: "Backend", items: ["Node.js", "Express", "MongoDB"] },
      { title: "Projects", items: ["Capstone", "Deployment", "Best Practices"] },
    ],
    mentors: [
      { name: "Mentor A", title: "Senior Engineer" },
      { name: "Mentor X", title: "Frontend Lead" },
    ],
  },
  {
    id: "dsa-cpp",
    title: "Data Structures & Algorithms in C++",
    track: "dsa",
    level: "beginner",
    rating: 4.7,
    lessons: 90,
    mentor: "Mentor B",
    durationWeeks: 16,
    description: "Master DSA patterns and problem solving in C++ with practice sets.",
    curriculum: [
      { title: "Basics", items: ["Arrays", "Strings", "Recursion"] },
      { title: "Advanced", items: ["Graphs", "DP", "Greedy"] },
    ],
    mentors: [{ name: "Mentor B", title: "SDE II" }],
  },
  {
    id: "ml-python",
    title: "Python & Machine Learning",
    track: "ml",
    level: "intermediate",
    rating: 4.6,
    lessons: 110,
    mentor: "Mentor C",
    durationWeeks: 20,
    description: "End‑to‑end ML with sklearn and practical projects.",
    curriculum: [
      { title: "Python", items: ["Syntax", "Pandas", "Numpy"] },
      { title: "ML", items: ["Regression", "Classification", "Clustering"] },
    ],
    mentors: [{ name: "Mentor C", title: "ML Engineer" }],
  },
  {
    id: "system-design",
    title: "System Design Essentials",
    track: "system-design",
    level: "advanced",
    rating: 4.5,
    lessons: 40,
    mentor: "Mentor D",
    durationWeeks: 8,
    description: "High‑level and low‑level design interviews preparation.",
    curriculum: [
      { title: "HLD", items: ["Scalability", "Caching", "Databases"] },
      { title: "LLD", items: ["OOP", "Design Patterns"] },
    ],
    mentors: [{ name: "Mentor D", title: "Architect" }],
  },
];

