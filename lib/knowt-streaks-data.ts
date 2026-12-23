export const knowtStreaksMeta = {
  title: "Knowt Streaks",
  summary:
    "Knowt was growing by 20,000 users each month, but many weren't sticking around after the first week. In a 2-week design challenge, I worked directly with the CEO to design Knowt Streaks: a 0-to-1 feature built to motivate consistent study habits and keep learners coming back.",
  heroImage: "/framer/3PAnngtYzBgi3ns5XV1mQabE.png",
  heroAlt: "Knowt Streaks screens for home, streak progress, and goals",
  context:
    "Knowt is a flashcard app for anything from studying for school exams to practicing language vocabulary.",
} as const;

export const heroStats = [
  { value: "UX Research, Product Design", label: "Role" },
  { value: "1 CEO, Founder", label: "Team" },
  { value: "2 weeks", label: "Timeline" },
] as const;

export const stickyNav = [
  { label: "Overview", href: "#overview-1" },
  { label: "Empathize", href: "#empathize" },
  { label: "Objective", href: "#objective" },
  { label: "Iteration", href: "#iteration" },
  { label: "Key Features", href: "#features" },
  { label: "Reflection", href: "#reflect" },
] as const;

export const personas = [
  {
    title: "Aspiring medical student",
    body: "Studying for the MCAT and needed structure, consistency, and a way to track progress over long study sessions.",
  },
  {
    title: "High school AP student",
    body: "Balancing multiple exams and motivated by grades, sharing progress with friends, and already emotionally attached to Kai",
  },
  {
    title: "Life-long language learner",
    body: "Driven by intrinsic motivation but prone to falling off without external nudges",
  },
] as const;

export const commonGoals = [
  "Choose whether to participate and receive notifications",
  "Share their progress with friends for motivation",
  "Review, analyze, and plan through a simple calendar",
] as const;

export const whyStreaks = [
  {
    label: "User needs",
    body: "Motivation to study consistently for exams and language goals",
  },
  {
    label: "But, currently",
    body: "Users are limited to simple push notifications and their own will power",
  },
  {
    label: "So, let's",
    body: "Introduce a streaks feature to keep users accountable and meet study goals",
  },
] as const;

export const streakCompare = [
  {
    title: "Passive",
    video: "/framer/s9utjhb06e22AXIII48hQI1w4o.mp4",
    body: "For passive, having a long list of streak history allowed users to screen record/capture and promotes share-ability at the cost of additional features below it. It was copy-able, like Anki, to show how many streak days you have. On the upside, there was space for a quick preview at the top.",
  },
  {
    title: "Active",
    video: "/framer/V95azFUxpQfeFtp3c9krK01etcM.mp4",
    body: "With active, a short calendar leaves space for other items like goals. There was also the opportunity to add a more active, informative calendar with exam dates visible.",
  },
] as const;
