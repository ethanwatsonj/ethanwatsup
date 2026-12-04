export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type HeroStat = {
  label: string;
  value: string;
};

export type DetailSection = {
  title: string;
  body?: string[];
  bullets?: string[];
  quote?: string;
};

export type DetailPage = {
  slug: string;
  href: string;
  title: string;
  eyebrow?: string;
  summary: string;
  heroStats?: HeroStat[];
  cta?: NavItem;
  image?: string;
  sections: DetailSection[];
};

export const socialLinks: NavItem[] = [
  { label: "Email", href: "mailto:ethanwatsonj88@gmail.com", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ethanjwatson/", external: true },
  { label: "X", href: "https://x.com/ethanwatsup", external: true },
  { label: "Github", href: "https://github.com/ethanwatsonj", external: true },
];

export const navLinks: NavItem[] = [
  { label: "Work", href: "/" },
  { label: "About", href: "/about" },
  { label: "Archive", href: "/archive" },
  {
    label: "Resume",
    href: "https://drive.google.com/file/d/1RcxjAb6OlPWpYpuqYgsAAcg-ya0A993H/view?usp=sharing",
    external: true,
  },
];

export const homeIntro = {
  title: "Ethan's a pragmatic-yet-playful product designer and systems thinker.",
  callouts: [
    { label: "Designing @ McGraw Hill", href: "/assignment-manager" },
    { label: "Building with Cursor", href: "https://x.com/ethanwatsup", external: true },
    { label: "Making Slack Emojis", href: "/about#meme" },
  ],
};

export const featuredProjects = [
  {
    title: "SIMnet Assignment Manager",
    blurb: "Increasing retention for 40K+ instructors managing 6M+ student assignments.",
    href: "/assignment-manager",
    image: "/framer/DtVAO54lXTht18Sc1frKu0dpEUU.png",
  },
  {
    title: "Grabbit, Annotation and Organization",
    blurb: "Raising the bar on how designers and developers organize themselves and communicate with others.",
    href: "/grabbit",
    image: "/framer/WyC28dnxig37xmkmvIZpER0qws.png",
  },
  {
    title: "AI Reader in Smartbook",
    blurb: "Boosting student engagement by 2.1x with a gen-AI learning tool during homework.",
    href: "/ai-reader",
    image: "/framer/YVH12csiR9VXZHM2G0M9Zh1xiQ.png",
  },
  {
    title: "Kom Browser",
    blurb: "Agentic browsing oriented around your communities.",
    href: "https://kom-browser.vercel.app/",
    external: true,
    image: "/framer/bfOy4Myu1wwKcnrpFBv23wQ1qc.png",
  },
];

export const archiveCards = [
  {
    title: "Knowt Streaks",
    blurb: "Motivating learners to maintain consistent study habits.",
    href: "/knowt-streaks",
  },
  {
    title: "USAID MyPlan",
    blurb: "Connecting employees to their organization's gender equality initiatives.",
    href: "/my-plan",
  },
  {
    title: "Pacific Marine Environmental Laboratory",
    blurb: "Archived work from earlier visual and product explorations.",
  },
  {
    title: "Garmin Connect",
    blurb: "Re-thinking how an app I use daily could be more useful to me.",
  },
  {
    title: "Safety Spotlight",
    blurb: "Providing parents with school security details.",
  },
  {
    title: "Trackback",
    blurb: "A side exploration in memory, movement, and playback.",
  },
  {
    title: "Telehealth Appointments",
    blurb: "Connecting patients and providers through virtual appointments.",
    href: "/healthcare-video",
  },
  {
    title: "Artle",
    blurb: "Bite-size art history lessons.",
  },
  {
    title: "Map Animation",
    blurb: "Associated with a drug data research center.",
  },
];

export const writingPosts: DetailPage[] = [
  {
    slug: "sep-2026",
    href: "/writing/sep-2026",
    title: "What decisions, for which stakeholders",
    eyebrow: "Sep 2026",
    summary: "Writing goes here later.",
    sections: [
      {
        title: "Draft",
        body: [
          "This page is intentionally sparse on the live site today. The route is public, but the article is still in-progress.",
        ],
      },
    ],
  },
];

export const detailPages: DetailPage[] = [
  {
    slug: "assignment-manager",
    href: "/assignment-manager",
    title: "SIMnet Assignment Manager",
    eyebrow: "Product Designer • PM, 4 Developers • Fall 2025",
    summary:
      "For 40,000+ faculty each semester, customer specialists were the only way to manage 6M+ student assignments. Ethan led the redesign so instructors could edit and organize on their own.",
    heroStats: [
      { label: "Week 2 retention", value: "14% to 33%" },
      { label: "Task completion", value: "20% to 90%" },
      { label: "Specialist tickets", value: "Reduced by 40%" },
    ],
    image: "/framer/DtVAO54lXTht18Sc1frKu0dpEUU.png",
    sections: [
      {
        title: "Context",
        body: [
          "SIMnet is McGraw Hill's learning platform for computer software, and assignment management is where instructors live and breathe.",
          "Despite being the most-used feature in the product, it consistently ranked last in NPS and generated repeat support friction.",
        ],
      },
      {
        title: "Instructors hit two walls: finding features and using them",
        bullets: [
          "Requested in 4 out of 10 support tickets.",
          "Only 20% of instructors could bulk-edit and organize on their own.",
          "The successful funnel between edit, organize, or view averaged just 23%.",
        ],
      },
      {
        title: "One workspace eliminates context switching",
        body: [
          "Everything was unified into a tree grid pattern inspired by tools like Jira, Canvas, and Google Drive, with folders always visible and every action reachable without switching spaces.",
        ],
      },
      {
        title: "Bulk editing moved where instructors looked first",
        body: [
          "Bulk editing had been hidden under drag selections. Through iteration and testing, bulk actions moved into the top-left where instructors naturally expected them.",
        ],
      },
      {
        title: "Accessibility deadlock became a product breakthrough",
        body: [
          "The product team and accessibility partners were stuck between incomplete drag-and-drop references and product requirements.",
          "Ethan dove into WCAG 2.2 AA criteria early, annotated solutions sooner, and found a compromise the whole org could adopt.",
        ],
      },
      {
        title: "Final outcome",
        bullets: [
          "Two modes, one workspace: editing and organizing became familiar but no longer conflicted.",
          "Task completion jumped from 20% to 90%.",
          "Week 2 retention grew from 14% to 33% year over year.",
          "Support tickets tied to bulk-editing and organizing effectively dropped to 0 after launch.",
        ],
      },
    ],
  },
  {
    slug: "ai-reader",
    href: "/ai-reader",
    title: "AI Reader in Smartbook",
    eyebrow: "Product Designer • AI PM, 2 Developers • 2026",
    summary:
      "A gen-AI study tool designed to support underserved students with personalized learning inside Smartbook, now accounting for 91% of AI Reader usage across McGraw Hill products.",
    heroStats: [
      { label: "Interactions", value: "52M from 2.3M+ students" },
      { label: "Engagement", value: "2.12x more time on assignments" },
      { label: "Product mix", value: "91% of usage in Smartbook" },
    ],
    image: "/framer/YVH12csiR9VXZHM2G0M9Zh1xiQ.png",
    sections: [
      {
        title: "Context",
        body: [
          "AI Reader is a gen-AI tool that lets students select text and get simplified explanations and study tools.",
          "Smartbook is an adaptive assignment that surfaces concepts students are not yet confident on, making it a natural but more complex home for AI Reader.",
        ],
      },
      {
        title: "Today's reality: ChatGPT doesn't cover learning science",
        body: [
          "More than 60% of students use AI to look up answers, but answer-only behavior can weaken deeper understanding, analysis, and application.",
        ],
      },
      {
        title: "The key product tension",
        body: [
          "Putting AI directly inside questions made students skip authored content entirely.",
          "Showing AI first also made authors feel replaced and raised trust concerns when students treated hallucinations as truth.",
        ],
      },
      {
        title: "What testing uncovered",
        bullets: [
          "Students wanted AI Reader openable directly beside each concept.",
          "Persistent history mattered, especially because 74% of Smartbook students used phones.",
          "Keeping the question stem visible became a favorite idea and shipped into the product.",
        ],
      },
      {
        title: "Impact",
        bullets: [
          "52M interactions from 2.3M+ unique users since launch.",
          "Students using AI Reader spend 112% more time on the platform than non-AI users.",
          "There were no signs of systematic cheating; first-tries correct decreased by 5.1 percentage points.",
        ],
      },
      {
        title: "Reflection",
        quote:
          "Working in such a minimal, blue-sky space showed me the value in tight, consistent feedback loops.",
      },
    ],
  },
  {
    slug: "grabbit",
    href: "/grabbit",
    title: "Grabbit: Screen Capture, Annotator, and Organizer",
    summary:
      "A utility for capturing, annotating, and organizing screenshots and recordings with local or API-backed AI assistance.",
    cta: { label: "Follow on X", href: "https://x.com/ethanwatsup", external: true },
    image: "/framer/WyC28dnxig37xmkmvIZpER0qws.png",
    sections: [
      {
        title: "Screen Capture",
        body: ["Screenshot or recording, region or window, annotated or not."],
      },
      {
        title: "Group by Projects",
        body: ["Organize image and video files within iCloud or local."],
      },
      {
        title: "LLM and Gemini API",
        body: [
          "Organize and rename files using local LLMs or an API key.",
          "Free Apple Foundation Model support is part of the workflow.",
        ],
      },
      {
        title: "More details",
        bullets: [
          "Bulk organizing and renaming with Apple Foundation Models.",
          "Spotlighting content you care about.",
          "Zooming in during video.",
          "Companion iOS app for the same iCloud folders and files.",
        ],
      },
    ],
  },
  {
    slug: "malo",
    href: "/malo",
    title: "Malo, the community based browser.",
    summary: "Organize for you and for the people in your life.",
    image: "/framer/7hNDCZS42ohM4AL3AFJJI3Kqk.png",
    sections: [
      {
        title: "Direction",
        body: [
          "The current live page is intentionally lightweight and repetitive, acting more like a concept landing page than a full case study.",
        ],
      },
      {
        title: "Core themes",
        bullets: [
          "Community-based browsing.",
          "Bulk organizing and renaming.",
          "Apple Foundation Models or your own API key.",
        ],
      },
    ],
  },
  {
    slug: "knowt-streaks",
    href: "/knowt-streaks",
    title: "Knowt Streaks",
    summary:
      "A 0-to-1 feature designed directly with the Knowt CEO to motivate consistent study habits and improve week-one retention.",
    heroStats: [
      { label: "Growth backdrop", value: "20,000 new users / month" },
      { label: "Challenge", value: "70% churn after week one" },
      { label: "Sprint", value: "2-week design challenge" },
    ],
    image: "/framer/86s96dHaw2h14vyCiC7sfshn0Q.png",
    sections: [
      {
        title: "User research",
        body: [
          "Ethan spoke with an aspiring medical student, a high school AP student, and a lifelong language learner to understand different motivations for study consistency.",
        ],
      },
      {
        title: "Why streaks",
        bullets: [
          "Users wanted optional notifications and accountability.",
          "Shareable progress with friends mattered.",
          "A simple calendar helped users review, analyze, and plan.",
        ],
      },
      {
        title: "Design direction",
        body: [
          "Passive heatmap-like systems were shareable but weak motivators, while active systems like Duolingo's were motivating but risked overbearing the core product.",
          "The final direction landed in the middle: not too active, not too passive.",
        ],
      },
      {
        title: "Integration",
        body: [
          "Placing streaks in the top bar balanced discoverability with non-intrusion. After quizzes, Kai and lightweight celebration cues reinforced progress without derailing studying.",
        ],
      },
      {
        title: "Reflection",
        quote:
          "I really enjoyed this passion project because research heavily informed the decisions I made, while letting me practice integrating a feature into an existing app.",
      },
    ],
  },
  {
    slug: "axis-admin",
    href: "/axis-admin",
    title: "SIMnet Assignment Manager",
    eyebrow: "Product Designer, end to end",
    summary:
      "A more condensed, alternative public write-up of the Assignment Manager redesign focused on measurable impact and product principles.",
    heroStats: [
      { label: "Week 2 retention", value: "14% to 33%" },
      { label: "Task completion", value: "20% to 90%" },
      { label: "Specialist ticket volume", value: "Reduced by 40%" },
    ],
    image: "/framer/AYLEvki52uRU67aPgFhD00LSUJ8.png",
    sections: [
      {
        title: "Problem",
        body: [
          "Instructors needed customer specialists for tasks that should have been self-serve, from updating dozens of due dates to reordering assignments.",
        ],
      },
      {
        title: "Approach",
        bullets: [
          "Unify the work into one workspace with no context switching.",
          "Move bulk editing where instructors expect it.",
          "Separate organize mode from edit mode to reduce mental model conflict.",
        ],
      },
      {
        title: "Impact",
        bullets: [
          "All ten instructors preferred the new experience.",
          "Assignment NPS rose from 23 to 29.",
          "Patterns were later adopted by 9 designers across 4 other products.",
        ],
      },
    ],
  },
  {
    slug: "healthcare-video",
    href: "/healthcare-video",
    title: "Healthcare App Challenge",
    summary: "Connecting patients and providers through virtual appointments.",
    image: "/framer/VR6pBw00zaXuiPStaoMZr1FtVrM.png",
    sections: [
      {
        title: "Overview",
        body: [
          "The live site currently presents this project as a concise challenge page with a simple title and subtitle.",
        ],
      },
    ],
  },
  {
    slug: "my-plan",
    href: "/my-plan",
    title: "MyPlan",
    summary:
      "A product and strategy effort focused on helping business leaders organize and distribute gender equality initiatives across their organizations.",
    heroStats: [
      { label: "Team", value: "1 Product Owner, 2 Developers" },
      { label: "Role", value: "UX Research, Product Design" },
      { label: "Timeline", value: "3 months" },
    ],
    image: "/framer/S64op2zh0pxlBnAktkQmwVADZLA.png",
    sections: [
      {
        title: "Business problem",
        body: [
          "The Best Practices Framework saw fewer than 400 views in a year, only a small fraction of the 98 organizations implementing it.",
          "Business leaders had to copy, paste, and manually distribute practices to employees, often in low-data field environments.",
        ],
      },
      {
        title: "User problem",
        body: [
          "Business leaders required resources that help them get selected practices to employees in a scannable, always up-to-date format.",
        ],
      },
      {
        title: "Defining the feature",
        bullets: [
          "View the Best Practices Framework.",
          "Add relevant practices to MyPlan.",
          "Review and organize the plan.",
          "Distribute MyPlan by copy-paste or by link.",
        ],
      },
      {
        title: "Testing and onboarding",
        body: [
          "User testing showed that the product was intuitive but difficult to start from an empty state, which led to the introduction of a rapid assessment to pre-populate a first plan.",
        ],
      },
      {
        title: "Launch and design system work",
        body: [
          "The launch included a comprehensive responsive prototype, a style guide for the Best Practices Framework, and additions to Engendering Industries' broader design system.",
        ],
      },
    ],
  },
];

export const archivedPages: DetailPage[] = [
  {
    slug: "ai-reader-trailer",
    href: "/archives/ai-reader-trailer",
    title: "AI Reader",
    summary:
      "An earlier public framing of AI Reader focused on ethical AI support for students outside the classroom.",
    heroStats: [
      { label: "Team", value: "2 Product Owners, 1 Developer, 1 CPO" },
      { label: "Role", value: "UX Research, Product Design" },
      { label: "Timeline", value: "2 months" },
    ],
    sections: [
      {
        title: "Overview",
        body: [
          "The trailer page positions AI Reader as a way to give students alternative learning paths when they are stuck on difficult concepts at home.",
          "McGraw Hill saw the opportunity to shape ethical, learner-focused AI tools, which later led to the full AI Reader in Smartbook release.",
        ],
      },
      {
        title: "Availability",
        body: ["To learn more, the live page asks viewers to contact Ethan directly by email."],
      },
    ],
  },
];

export function getDetailPage(slug: string) {
  return detailPages.find((page) => page.slug === slug);
}

export function getWritingPost(slug: string) {
  return writingPosts.find((post) => post.slug === slug);
}

export function getArchivedPage(slug: string) {
  return archivedPages.find((page) => page.slug === slug);
}
