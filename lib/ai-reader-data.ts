export const aiReaderMeta = {
  title: "AI Reader in Smartbook",
  role: "Product Designer • AI PM, 2 Developers • 2026",
  logo: "/framer/734Lrh7K4miVgm5nTGrwJSGY40.png",
  summaryBefore: "At the start of 2026, I led design for a gen-AI study tool to give underserved students personalized learning. Today, it accounts for",
  summaryEmphasis: "91% of AI Reader's usage",
  summaryAfter: "in McGraw Hill products.",
  heroVideo: "/framer/skMxBIxsWj2wCN1Z7xxmTy3eFZQ.mp4",
  context:
    "AI Reader is a gen-AI tool: select any text, get simplified explanations and study tools. Smartbook is an adaptive assignment that points students toward concepts they aren't yet confident on.",
} as const;

export const heroStats = [
  {
    value: "52M interactions from 2.3M+ students since launch",
    label: "Feature Adoption",
  },
  {
    value: "Spend 2.12x more time on their assignments",
    label: "Students using AI Reader",
  },
] as const;

export const stickyNav = [
  { label: "Overview", href: "#overview-1" },
  { label: "Define", href: "#define" },
  { label: "Design", href: "#design" },
  { label: "Impact", href: "#impact" },
  { label: "Reflection", href: "#reflect" },
] as const;

export const quote = {
  name: "Louis Nejame – AI PM",
  avatar: "/framer/NAgYbL5Pl4DsFV4Jp7S6pzghBy0.png",
  paragraphs: [
    {
      before: "Ethan has been ",
      emphasis: "the",
      after:
        " secret weapon for me to getting projects off the ground/unstuck etc. He's on our Design team and brings the forward-thinking design we desperately need, and has navigated a lot of red tape to get us great mockups.",
    },
    {
      before: "In addition, Ethan just rocks so he's a good guy to know",
      emphasis: null,
      after: "",
    },
  ],
} as const;

export const placementConcepts = [
  {
    src: "/framer/PKQHIElnKTFG0iLJdWJjj2y3I6I.png",
    width: 3460,
    height: 3214,
    alt: "AI Reader placement concept A",
  },
  {
    src: "/framer/azxyLmq05L4MeUrWdMEGqUKkJs.png",
    width: 3421,
    height: 3215,
    alt: "AI Reader placement concept B",
  },
] as const;

export const authoredCompare = [
  {
    src: "/framer/4p5FocXlZjKG65xSPS0ApDyfVwI.png",
    kind: "image" as const,
    title: "Embedded directly in questions",
    titleMuted: true,
    body: "Students almost always entirely skipped authored content, and even more shocking, was when a student took a hallucination as the truth.",
    bodyEmphasis: "hallucination",
    width: 3979,
    height: 3649,
  },
  {
    src: "/framer/rrbUeiLSr76Ljt2Fi5f8WKnnk.png",
    kind: "image" as const,
    title: "Secondary to eBook content",
    titleMuted: false,
    body: "I interviewed two authors, too, and they felt completely replaced. Trust would be broken if we showed AI content first.",
    width: 5760,
    height: 4096,
  },
] as const;

export const impactMetrics = [
  "52M interactions from 2.3M+ unique users, 91% using Smartbook",
  "Students with usage spend 112% more time on the platform than non-AI users",
  "No signs of systematic cheating. (-5.1pp first-tries correct)",
] as const;

export const reflection = {
  processTitle:
    "This project's process was constantly changing, and it produced fast, chaotic ideas",
  processBody:
    "On paper, we did two testing rounds; n=6 and n=7 with students. In reality though, we changed designs, tried new directions, and shared different ideas after almost every call we had, and it was very much the three of us trying a million things out.",
  processImage: "/framer/HcKQqE1TNfMSSkdLcLhqHk8K5I.png",
  title: "Reflection",
  paragraphs: [
    "Working in such a minimal, blue-sky space showed me the value in tight, consistent feedback loops. I was in calls with students and teachers every day, showing design ideas, and furiously trying new ideas based on our conversations.",
    "This was my 10% project at the time, something I took on outside of work hours. The things I learned and the connections I made are some of my most valuable ones yet.",
  ],
} as const;
