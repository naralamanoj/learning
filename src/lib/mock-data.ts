export type PlatformRef = { name: string; url: string };

export type Course = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  price: number;
  rating: number;
  students: number;
  hours: number;
  lessons: number;
  instructor: { name: string; title: string; initials: string };
  tags: string[];
  gradient: string;
  image: string;
  youtubeId: string;
  references: PlatformRef[];
  description: string;
  outcomes: string[];
  modules: { title: string; lessons: { title: string; duration: string; youtubeId?: string }[] }[];
};

const grads = [
  "from-indigo-500 to-violet-500",
  "from-fuchsia-500 to-purple-600",
  "from-cyan-400 to-indigo-500",
  "from-emerald-400 to-teal-500",
  "from-amber-400 to-rose-500",
  "from-sky-400 to-violet-500",
  "from-pink-500 to-indigo-500",
  "from-lime-400 to-emerald-500",
];

export const categories = [
  "All",
  "Development",
  "Data Science",
  "Design",
  "Business",
  "AI & ML",
  "Marketing",
];

export const courses: Course[] = [
  {
    id: "1", slug: "advanced-react-patterns",
    title: "Advanced React Patterns & Architecture",
    subtitle: "Build production-grade UIs with hooks, suspense, and composition.",
    category: "Development", level: "Advanced",
    price: 89, rating: 4.9, students: 18420, hours: 28, lessons: 142,
    instructor: { name: "Maya Chen", title: "Staff Engineer · Vercel", initials: "MC" },
    tags: ["React", "TypeScript", "Architecture"],
    gradient: grads[0],
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&q=80&auto=format&fit=crop",
    youtubeId: "Tn6-PIqc4UM",
    references: [
      { name: "React Docs", url: "https://react.dev/learn" },
      { name: "Frontend Masters · React", url: "https://frontendmasters.com/topics/react/" },
      { name: "Udemy · Advanced React", url: "https://www.udemy.com/topic/react/" },
    ],
    description: "Master the patterns top engineers use to ship scalable React apps. From compound components to concurrent rendering, you'll level up with real-world projects.",
    outcomes: ["Design composable component APIs", "Use Suspense & transitions in production", "Architect large React codebases", "Optimize rendering at scale"],
    modules: [
      { title: "Foundations", lessons: [{ title: "Mental models", duration: "12:30", youtubeId: "Tn6-PIqc4UM" }, { title: "Composition over config", duration: "18:45" }] },
      { title: "Concurrent React", lessons: [{ title: "Suspense boundaries", duration: "22:10", youtubeId: "SCQgE4mTnjU" }, { title: "useTransition deep dive", duration: "16:20" }] },
      { title: "Architecture", lessons: [{ title: "Feature-sliced design", duration: "24:00" }, { title: "Module boundaries", duration: "19:30" }] },
    ],
  },
  {
    id: "2", slug: "ml-from-scratch",
    title: "Machine Learning from Scratch",
    subtitle: "Build neural networks line-by-line in Python and PyTorch.",
    category: "AI & ML", level: "Intermediate",
    price: 119, rating: 4.8, students: 24310, hours: 42, lessons: 188,
    instructor: { name: "Arjun Patel", title: "ML Lead · DeepMind", initials: "AP" },
    tags: ["Python", "PyTorch", "Deep Learning"],
    gradient: grads[1],
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200&q=80&auto=format&fit=crop",
    youtubeId: "aircAruvnKk",
    references: [
      { name: "Coursera · Andrew Ng ML", url: "https://www.coursera.org/specializations/machine-learning-introduction" },
      { name: "fast.ai", url: "https://www.fast.ai/" },
      { name: "Khan Academy · Linear Algebra", url: "https://www.khanacademy.org/math/linear-algebra" },
    ],
    description: "Demystify ML. Implement every algorithm by hand before reaching for libraries.",
    outcomes: ["Understand backprop intuitively", "Implement transformers from scratch", "Train models efficiently", "Ship ML products"],
    modules: [
      { title: "Math you need", lessons: [{ title: "Linear algebra refresher", duration: "20:00", youtubeId: "fNk_zzaMoSs" }] },
      { title: "Neural nets", lessons: [{ title: "Forward + backward", duration: "30:00", youtubeId: "aircAruvnKk" }] },
    ],
  },
  {
    id: "3", slug: "design-systems",
    title: "Design Systems for Product Teams",
    subtitle: "From tokens to themeable component libraries.",
    category: "Design", level: "Intermediate",
    price: 79, rating: 4.9, students: 9820, hours: 18, lessons: 96,
    instructor: { name: "Sofia Marek", title: "Design Lead · Linear", initials: "SM" },
    tags: ["Figma", "Tokens", "Components"],
    gradient: grads[2],
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=1200&q=80&auto=format&fit=crop",
    youtubeId: "EK-pHkc5EL4",
    references: [
      { name: "Skillshare · Design Systems", url: "https://www.skillshare.com/en/search?query=design%20systems" },
      { name: "Figma Learn", url: "https://help.figma.com/" },
      { name: "Refactoring UI", url: "https://www.refactoringui.com/" },
    ],
    description: "Build a design system that scales across teams, surfaces, and platforms.",
    outcomes: ["Design durable tokens", "Govern component APIs", "Theme across brands", "Ship with confidence"],
    modules: [{ title: "Tokens", lessons: [{ title: "Semantic vs primitive", duration: "14:00", youtubeId: "EK-pHkc5EL4" }] }],
  },
  {
    id: "4", slug: "data-engineering",
    title: "Modern Data Engineering",
    subtitle: "Build pipelines with dbt, Airflow, and the lakehouse.",
    category: "Data Science", level: "Advanced",
    price: 99, rating: 4.7, students: 7340, hours: 32, lessons: 124,
    instructor: { name: "Daniel Okafor", title: "Principal · Snowflake", initials: "DO" },
    tags: ["dbt", "Airflow", "SQL"],
    gradient: grads[3],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format&fit=crop",
    youtubeId: "qWru-b6m030",
    references: [
      { name: "dbt Learn", url: "https://courses.getdbt.com/" },
      { name: "Coursera · Data Engineering", url: "https://www.coursera.org/professional-certificates/google-data-engineering" },
      { name: "Udacity · Data Engineering", url: "https://www.udacity.com/course/data-engineer-nanodegree--nd027" },
    ],
    description: "Design reliable data platforms the way top companies do.",
    outcomes: ["Model warehouses with dbt", "Orchestrate with Airflow", "Build for reliability", "Cost-optimize"],
    modules: [{ title: "Foundations", lessons: [{ title: "Lakehouse 101", duration: "16:40", youtubeId: "qWru-b6m030" }] }],
  },
  {
    id: "5", slug: "startup-finance",
    title: "Startup Finance & Fundraising",
    subtitle: "From seed to Series B — models, cap tables, term sheets.",
    category: "Business", level: "Beginner",
    price: 59, rating: 4.6, students: 4210, hours: 12, lessons: 64,
    instructor: { name: "Priya Shah", title: "Partner · Sequoia", initials: "PS" },
    tags: ["Finance", "Fundraising"],
    gradient: grads[4],
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80&auto=format&fit=crop",
    youtubeId: "Lj4-XQXkdNk",
    references: [
      { name: "YC Startup School", url: "https://www.startupschool.org/" },
      { name: "LinkedIn Learning · Finance", url: "https://www.linkedin.com/learning/topics/finance" },
      { name: "Stripe Atlas Guides", url: "https://stripe.com/atlas/guides" },
    ],
    description: "Demystify startup finance with templates VCs actually use.",
    outcomes: ["Build defensible models", "Negotiate term sheets", "Manage burn", "Plan rounds"],
    modules: [{ title: "Models", lessons: [{ title: "Three-statement basics", duration: "22:00", youtubeId: "Lj4-XQXkdNk" }] }],
  },
  {
    id: "6", slug: "llm-engineering",
    title: "LLM Application Engineering",
    subtitle: "RAG, agents, evals — ship AI products that work.",
    category: "AI & ML", level: "Advanced",
    price: 129, rating: 4.9, students: 15670, hours: 24, lessons: 110,
    instructor: { name: "Noah Lindqvist", title: "Founder · Helix AI", initials: "NL" },
    tags: ["LLM", "RAG", "Agents"],
    gradient: grads[5],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80&auto=format&fit=crop",
    youtubeId: "zjkBMFhNj_g",
    references: [
      { name: "DeepLearning.AI · LLMs", url: "https://www.deeplearning.ai/short-courses/" },
      { name: "OpenAI Cookbook", url: "https://cookbook.openai.com/" },
      { name: "LangChain Docs", url: "https://python.langchain.com/" },
    ],
    description: "The pragmatic guide to building production LLM apps.",
    outcomes: ["Design RAG systems", "Build evaluation suites", "Wire reliable agents", "Cut costs"],
    modules: [{ title: "RAG", lessons: [{ title: "Retrieval pipelines", duration: "28:00", youtubeId: "zjkBMFhNj_g" }] }],
  },
  {
    id: "7", slug: "growth-marketing",
    title: "Growth Marketing Playbook",
    subtitle: "Acquisition, activation, retention — with real teardowns.",
    category: "Marketing", level: "Intermediate",
    price: 69, rating: 4.7, students: 6890, hours: 14, lessons: 72,
    instructor: { name: "Elena Ruiz", title: "Head of Growth · Notion", initials: "ER" },
    tags: ["Growth", "SEO", "Analytics"],
    gradient: grads[6],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80&auto=format&fit=crop",
    youtubeId: "0e8GxNpQ27w",
    references: [
      { name: "Reforge", url: "https://www.reforge.com/" },
      { name: "CXL Institute", url: "https://cxl.com/institute/" },
      { name: "Google Skillshop", url: "https://skillshop.withgoogle.com/" },
    ],
    description: "Frameworks, channels, and experiments that actually move metrics.",
    outcomes: ["Run growth experiments", "Build attribution", "Optimize funnels", "Scale channels"],
    modules: [{ title: "Channels", lessons: [{ title: "SEO at scale", duration: "20:00", youtubeId: "0e8GxNpQ27w" }] }],
  },
  {
    id: "8", slug: "rust-systems",
    title: "Systems Programming in Rust",
    subtitle: "Zero-cost abstractions, ownership, and async runtimes.",
    category: "Development", level: "Advanced",
    price: 109, rating: 4.8, students: 8120, hours: 36, lessons: 156,
    instructor: { name: "Kenji Watanabe", title: "Distributed Sys · AWS", initials: "KW" },
    tags: ["Rust", "Systems"],
    gradient: grads[7],
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80&auto=format&fit=crop",
    youtubeId: "BpPEoZW5IiY",
    references: [
      { name: "Rust Book", url: "https://doc.rust-lang.org/book/" },
      { name: "Rustlings", url: "https://github.com/rust-lang/rustlings" },
      { name: "Exercism · Rust", url: "https://exercism.org/tracks/rust" },
    ],
    description: "Learn the language that's eating systems programming.",
    outcomes: ["Master ownership", "Build async services", "Write FFI bindings", "Profile and optimize"],
    modules: [{ title: "Ownership", lessons: [{ title: "Borrow checker", duration: "26:00", youtubeId: "BpPEoZW5IiY" }] }],
  },
];

export const enrolled = [
  { courseId: "1", progress: 64, lastLesson: "useTransition deep dive" },
  { courseId: "6", progress: 28, lastLesson: "Retrieval pipelines" },
  { courseId: "3", progress: 92, lastLesson: "Theming across brands" },
];

export const stats = {
  learners: "120K+",
  instructors: "2.4K",
  courses: "8.5K",
  countries: 142,
};

export const learningPlatforms: PlatformRef[] = [
  { name: "Coursera", url: "https://www.coursera.org/" },
  { name: "Udemy", url: "https://www.udemy.com/" },
  { name: "Khan Academy", url: "https://www.khanacademy.org/" },
  { name: "edX", url: "https://www.edx.org/" },
  { name: "Skillshare", url: "https://www.skillshare.com/" },
  { name: "LinkedIn Learning", url: "https://www.linkedin.com/learning/" },
  { name: "Pluralsight", url: "https://www.pluralsight.com/" },
  { name: "freeCodeCamp", url: "https://www.freecodecamp.org/" },
  { name: "MIT OpenCourseWare", url: "https://ocw.mit.edu/" },
  { name: "YouTube Learning", url: "https://www.youtube.com/learning" },
];
