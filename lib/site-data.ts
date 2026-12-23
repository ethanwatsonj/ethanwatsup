export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type WorkItem = {
  title: string;
  blurb: string;
  href: string;
  image: string;
  video?: string;
  external?: boolean;
  hidden?: boolean;
};

export const headerLinks: NavItem[] = [
  { label: "Lab", href: "/lab" },
  { label: "About", href: "/about" },
];

export type CaseStudy = {
  title: string;
  href: string;
};

export const caseStudies: CaseStudy[] = [
  { title: "SIMnet Assignment Manager", href: "/assignment-manager" },
  { title: "Admin Tools, Pairing and analytics", href: "/admin-tools" },
  { title: "Grabbit", href: "/grabbit" },
  { title: "AI Reader in Smartbook", href: "/ai-reader" },
  { title: "Knowt Streaks", href: "/knowt-streaks" },
];

export function caseStudyFromPath(pathname: string) {
  return caseStudies.find((item) => item.href === pathname);
}

export const footerLinks: NavItem[] = [
  { label: "Email", href: "mailto:ethanwatsonj88@gmail.com", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ethanjwatson/", external: true },
  { label: "X", href: "https://x.com/ethanwatsup", external: true },
  { label: "Github", href: "https://github.com/ethanwatsonj", external: true },
  {
    label: "Resume",
    href: "https://drive.google.com/file/d/1RcxjAb6OlPWpYpuqYgsAAcg-ya0A993H/view?usp=sharing",
    external: true,
  },
];

export const homeIntro = {
  words: [
    "Ethan’s",
    "a",
    "pragmatic-",
    "yet-",
    "playful",
    "product",
    "designer",
    "and",
    "systems",
    "thinker.",
  ],
  callouts: [
    { label: "Designing @ McGraw Hill", href: "/assignment-manager" },
    {
      label: "Building with Cursor",
      href: "https://x.com/ethanwatsup",
      external: true,
    },
    { label: "Making Slack Emojis", href: "/about#meme", meme: true },
  ],
};

/** Media paths match artifacts/framer-pages/home.html → public/framer */
export const featuredProjects: WorkItem[] = [
  {
    title: "SIMnet Assignment Manager",
    blurb: "Increasing retention for 40K+ instructors managing 6M+ student assignments",
    href: "/assignment-manager",
    image: "/framer/DtVAO54lXTht18Sc1frKu0dpEUU.png",
    video: "/framer/jiOX9NDC1kz2gebP03MFAtH7g.mp4",
  },
  {
    title: "Admin Tools, Pairing and analytics",
    blurb: "Designing admin tools for pairing and analytics",
    href: "/admin-tools",
    image: "/framer/DtVAO54lXTht18Sc1frKu0dpEUU.png",
    video: "/framer/jiOX9NDC1kz2gebP03MFAtH7g.mp4",
    hidden: true,
  },
  {
    title: "Grabbit",
    blurb:
      "Raising the bar on how designers and developers organize their projects' creative files",
    href: "/grabbit",
    image: "/framer/WyC28dnxig37xmkmvIZpER0qws.png",
    video: "/framer/iS5FqmrUEv2C7Lem19kl3ztEcQ.mp4",
  },
  {
    title: "AI Reader in Smartbook",
    blurb: "Boosting student engagement by 2.1x with a gen-AI learning tool during homework",
    href: "/ai-reader",
    image: "/framer/YVH12csiR9VXZHM2G0M9Zh1xiQ.png",
    video: "/framer/skMxBIxsWj2wCN1Z7xxmTy3eFZQ.mp4",
  },
  {
    title: "Kom Browser",
    blurb: "Agentic browsing oriented around your communities",
    href: "https://kom-browser.vercel.app",
    image: "/framer/DtVAO54lXTht18Sc1frKu0dpEUU.png",
    external: true,
  },
];
