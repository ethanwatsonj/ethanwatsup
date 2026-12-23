export const adminToolsMeta = {
  title: "Admin tools, pairing and analytics",
  role: "Founding Product Designer • PM, 3 Developers • Fall 2026",
  logo: "/framer/734Lrh7K4miVgm5nTGrwJSGY40.png",
  summary:
    "In the summer of 2026, McGraw Hill's Higher Education team decided to invest in their first dedicated platform for admins. I joined the team as the lead and sole designer, first focusing on growth and platform-agnostic tools like Multiple Course Pairing.",
  prototypeHref: "https://axis-hype.vercel.app",
  heroVideo: "/admin-tools/axis-launch-film.mp4",
  finalSolutionVideo: "/framer/yaexSGAntoPom2rO3JZHRQSgCnc.mp4",
};

export const heroStats = [
  { value: "0 to 5 accounts", label: "Beta adopters" },
  { value: "~1 week to 32min", label: "API workflow completion speed" },
  { value: "32", label: "Initial NPS score" },
] as const;

export const stickyNav = [
  { label: "Back to Top", href: "#top" },
  { label: "Define", href: "#define" },
  { label: "Design", href: "#design" },
  { label: "Impact", href: "#impact" },
  { label: "Reflection", href: "#reflection" },
] as const;

export const supportMetrics = [
  "Requested in every 4 out of 10 support tickets",
  "23% avg funnel between edit, organize, or view",
  "Only 20% could bulk-edit and organize on their own",
] as const;

export const journeySteps = {
  top: [
    { text: "Discovers one workspace, assumes that's all there is" },
    {
      text: "Hits a task it can't do, ",
      accent: "unsure where else to look",
    },
  ],
  left: [{ text: "Calls support for a feature they can't find", tone: "alert" as const }],
  right: [
    { text: "Eventually navigates to the right workspace" },
    {
      text: "Still can't complete task, ",
      accent: "actions are buried and unexpected",
    },
    { text: "Calls support for a feature they can't figure out", tone: "alert" as const },
  ],
};

export const featureDemos = [
  {
    title: "Bulk Actions",
    src: "/framer/elZk1BHRUvd0igOA1rs1aiQYasE.mp4",
  },
  {
    title: "Nested Assignments",
    src: "/framer/gN211vQzgxb4djenSTew6WkGE9M.mp4",
  },
  {
    title: "Organizing",
    src: "/framer/RDzvgJ2woc1Zk9lHkNrMpr4bk.mp4",
  },
] as const;

export const bulkPlacement = [
  {
    src: "/framer/BQ2seRkT75FM8JaFD0qDXfQmhc.mp4",
    kind: "video" as const,
    title: "Bottom action bar",
    titleMuted: true,
    body: "4 out of 15 instructors expected the actions column to perform a bulk action, not the bar below.",
  },
  {
    src: "/framer/aGL2iOkUYr7ZUbZTt7FRwCQieAE.mp4",
    kind: "video" as const,
    title: "Top left bulk-actions",
    titleMuted: false,
    body: "All instructors successfully identified bulk scheduling and had the right expectations for how to activate it.",
  },
] as const;

export const organizeModes = [
  {
    src: "/framer/4h9XsiGLkSe5YaUgrHD7VGTITcs.png",
    kind: "image" as const,
    title: "Both actions together",
    titleMuted: true,
    body: "2 out of 5 instructors expected to bulk re-order with checkboxes. The other 3 weren't sure.",
    width: 1210,
    height: 888,
  },
  {
    src: "/framer/mFh4BhGsEZeTYjEO3xsI0PkwVVE.mp4",
    kind: "video" as const,
    title: "Separate modes",
    titleMuted: false,
    body: "5 out of 5 instructors successfully navigated to organize mode. All had the right expectations for both modes.",
  },
] as const;

export const nestingCompare = [
  {
    src: "/framer/93hccBG9ObZJISeoQN6UNRpoUc.png",
    title: "If I had left nesting alone,",
    body: "Folders could end up looking like this; a nightmare for anyone using it.",
    width: 1652,
    height: 1540,
  },
  {
    src: "/framer/x3913U73isXXyWWd9LaYKXHGWPs.png",
    title: "Assignments also show up in Canvas",
    body: "Canvas, a parallel platform, has 1 level of nesting, and I wanted to mirror that.",
    width: 1654,
    height: 1540,
  },
] as const;

export const insightCards = [
  {
    title: "100% of instructors instantly found assignment tools",
    body: "Bulk-editing, organizing, assigning and viewing were all clear.",
    tone: "default" as const,
  },
  {
    title: "One workspace was easier to understand than three",
    body: "The unified layout eliminated confusion from context switching.",
    tone: "default" as const,
  },
  {
    title: "Having bulk-editing and organizing together was too much",
    body: "With checkboxes and drag handles side by side, instructors struggled, assuming checkboxes would re-order.",
    tone: "alert" as const,
  },
] as const;

export const quotes = [
  {
    text: '"We all used the course organizer to move and update lessons—very intuitive."',
    tone: "bg-quote-green text-quote-green-ink",
  },
  {
    text: '"First, I really liked the look of it and the ease of making assignments. Changing dates in a group was so much easier."',
    tone: "bg-quote-teal text-quote-teal-ink",
  },
  {
    text: '"Scheduling assignments and adjusting scheduling options like due dates was easy and seamless."',
    tone: "bg-yellow-100 text-quote-amber-ink",
  },
] as const;

export const impactStats = [
  {
    title: "Task completion jumped 20% → 90%",
    body: "The majority of instructors could complete core tasks like bulk-scheduling and organizing.",
  },
  {
    title: "Week 2 retention went from 14% (2025) to 33% (2026)",
    body: "This was YoY in May, and I'm following retention during back-to-school season, and at the end of a semester to see if that number shifts.",
  },
  {
    title: "Specialist ticket volume reduced by 40%",
    body: "Since full commercial release in summer 2026, tickets related to bulk-editing and organizing have effectively dropped to 0, significantly decreasing support time.",
  },
] as const;
