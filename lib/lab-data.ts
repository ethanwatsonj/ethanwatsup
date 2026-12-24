export const labMeta = {
  title: "Lab",
} as const;

export type LabItem = {
  id: string;
  title: string;
  body?: string;
  video?: string;
  videos?: readonly string[];
  poster?: string;
  /** Set to false for videos that should wait for the visitor to press play. */
  autoPlay?: boolean;
  /** Shown under the other media on the item's own page, not on the Lab grid. */
  pageVideo?: string;
  pageVideoPoster?: string;
  image?: string;
  images?: readonly string[];
  imageAlt?: string;
  imageAlts?: readonly string[];
  imageWidth?: number;
  imageHeight?: number;
  previewFit?: "cover" | "contain";
  /** Color around a "contain" preview. Match it to the edge of the image or video. */
  previewBackground?: string;
  /** Set to "text" to show only the title on the Lab grid, even when there is media. */
  card?: "text";
  href?: string;
  /** Public GitHub repository, linked from a button under the text. */
  repoHref?: string;
};

export const labItems: LabItem[] = [
  {
    id: "axis-admin",
    title: "AXIS, the Admin Platform",
    body: "Coming soon",
    video: "/framer/4UNX0r9MYKw0eEs89ycm0vN4b0.mp4",
  },
  {
    id: "figma-code-layers",
    title: "Figma Code Layers",
    body: "Introducing my design team to a new tool in Figma – Take an html page in a dev environment, bring that code into Figma, and we can now edit it from inside Figma.",
    video: "/lab/figma-code-layers-demo.mp4",
    poster: "/lab/figma-code-layers-preview.png",
    autoPlay: false,
    card: "text",
  },
  {
    id: "excitement-generator",
    title: "Introducing new badges and new onboarding",
    videos: [
      "/lab/cred-anim-1.mp4",
      "/lab/cred-anim-2.mp4",
      "/lab/cred-anim-3.mp4",
    ],
  },
  {
    id: "weight-up",
    title: "Weight Up",
    body: "Work out with a friend over Messages",
    image: "/lab/weight-up.png",
    imageAlt: "Weight Up iMessage screens showing a shared workout",
    imageWidth: 1024,
    imageHeight: 997,
    previewFit: "contain",
    pageVideo: "/lab/weight-up.mp4",
    pageVideoPoster: "/lab/weight-up-video.jpg",
    repoHref: "https://github.com/ethanwatsonj/up-lifting",
  },
  {
    id: "shorts-blocker",
    title: "Shorts Blocker, a Safari iOS extension",
    body: "I was watching WAY too many shorts and didn't want to mess with a bunch of 3 star rated apps with paywalls.",
    images: [
      "/lab/shorts-blocker-settings.jpg",
      "/lab/shorts-blocker-blocked.jpg",
    ],
    imageAlts: [
      "Shorts Blocker setup screen in Safari",
      "YouTube Shorts blocked screen in Safari",
    ],
    imageWidth: 281,
    imageHeight: 612,
    repoHref: "https://github.com/ethanwatsonj/shorts-blocker",
  },
  {
    id: "knowt-streaks",
    title: "Knowt Streaks",
    body: "Motivating learners to maintain consistent study habits",
    image: "/framer/3PAnngtYzBgi3ns5XV1mQabE.png",
    imageAlt: "Knowt Streaks screens for home, streak progress, and goals",
    imageWidth: 2400,
    imageHeight: 1350,
    href: "/knowt-streaks",
  },
  {
    id: "usaid-myplan",
    title: "USAID MyPlan",
    body: "Connecting employees to their organization's gender equality initiatives",
    image: "/framer/86s96dHaw2h14vyCiC7sfshn0Q.png",
    imageAlt: "USAID MyPlan Best Practices Framework on desktop and mobile",
    imageWidth: 1920,
    imageHeight: 1080,
  },
  {
    id: "pmel",
    title: "Pacific Marine Environmental Laboratory",
    body: "A refresh focused on how users view, navigate, and interact with PMEL.",
    image: "/framer/S64op2zh0pxlBnAktkQmwVADZLA.png",
    imageAlt: "Pacific Marine Environmental Laboratory homepage redesign",
    imageWidth: 2880,
    imageHeight: 2048,
  },
  {
    id: "garmin-connect",
    title: "Garmin Connect",
    body: "Re-thinking how an app I use daily (Garmin Connect) could be more useful to me",
    video: "/framer/3jns1Efa8swU9s91o0nYhh7o.mp4",
    previewFit: "contain",
    previewBackground: "#eef0f2",
  },
  {
    id: "safety-spotlight",
    title: "Safety Spotlight",
    body: "Providing parents with school security details",
    image: "/framer/mTaREWDbWEtmKfmDhTUmqfNTPTU.png",
    imageAlt: "Safety Spotlight phone screen with school security resources",
    imageWidth: 1336,
    imageHeight: 1748,
    previewFit: "contain",
    previewBackground: "#f6f8ff",
  },
  {
    id: "trackback",
    title: "Trackback",
    body: "Experiencing concerts, Protothon 2024",
    video: "/lab/trackback.mp4",
    previewFit: "contain",
    previewBackground: "#fafafe",
  },
  {
    id: "telehealth",
    title: "Telehealth Appointments",
    body: "Connecting patients and providers through virtual appointments",
    video: "/framer/SiIge40dXXjy9aADjnhLEehfUY.mp4",
  },
  {
    id: "artle",
    title: "Artle",
    body: "Bite-size art history lessons",
    video: "/lab/artle.mp4",
    previewFit: "contain",
    previewBackground: "#f7f7f7",
  },
  {
    id: "map-animation",
    title: "Map Animation",
    body: "Associated with a Drug Data Research Center",
    video: "/framer/xaEDzBR7S0Hci8ERbsPqIV7kgP8.mp4",
  },
  {
    id: "kom",
    title: "Kom",
    body: "The browser centered around the people, interests, and passions you care about.",
    image: "/lab/kom.jpg",
    imageAlt: "Kom browser showing a board of saved links called My Communities",
    imageWidth: 2400,
    imageHeight: 1522,
    repoHref: "https://github.com/ethanwatsonj/kom-browser",
  },
  {
    id: "andy",
    title: "Andy",
    body: "A personal design system. Its colors come from Grabbit, and other projects can copy its components in.",
    image: "/lab/andy.jpg",
    imageAlt: "Andy design system page showing button, input and checkbox components",
    imageWidth: 2160,
    imageHeight: 1440,
    repoHref: "https://github.com/ethanwatsonj/andy",
  },
  {
    id: "etudes",
    title: "Etudes",
    body: "A personal desktop app with a diary, a calorie tracker, Tagalog lessons, and a media browser.",
    image: "/lab/etudes.jpg",
    imageAlt: "Etudes showing a path of Tagalog lessons",
    imageWidth: 2160,
    imageHeight: 1440,
    repoHref: "https://github.com/ethanwatsonj/Etudes",
  },
  {
    id: "agenda-inbox",
    title: "Agenda Inbox",
    body: "Drag an invite onto your day to schedule it.",
    video: "/lab/agenda-inbox.mp4",
    poster: "/lab/agenda-inbox.jpg",
    repoHref: "https://github.com/ethanwatsonj/meetingcommit",
  },
  {
    id: "marble-rush",
    title: "Marble Rush",
    body: "Pick a marble and watch it race down a random course. Built as a Framer component.",
    image: "/lab/marble-rush.jpg",
    imageAlt: "Marble Rush start screen with five marbles at the top of a course",
    imageWidth: 2160,
    imageHeight: 1440,
    repoHref: "https://github.com/ethanwatsonj/framer-marble-race",
  },
  {
    id: "olive-branch",
    title: "Olive Branch",
    body: "A dense, neutral design system for platforms, creative tools, and developer tools.",
    image: "/lab/olive-branch.jpg",
    imageAlt: "Olive Branch design system page showing its type scale",
    imageWidth: 2160,
    imageHeight: 1440,
    repoHref: "https://github.com/ethanwatsonj/olive-branch-design-system",
  },
  {
    id: "sombr",
    title: "Sombr",
    body: "A Mac browser that keeps a library of people, projects, and areas beside the page.",
    poster: "/lab/sombr-home.jpg",
    image: "/lab/sombr.jpg",
    imageAlt: "Sombr saving the Wikipedia page about the Bauhaus to its library",
    imageWidth: 2400,
    imageHeight: 1333,
    repoHref: "https://github.com/ethanwatsonj/sombr",
  },
  {
    id: "waddle",
    title: "Waddle",
    body: "The Got2Go Google Maps Shared List is a lifesaver in NYC, so I built a wrapper that loads places dynamically (Shared Lists load 1000+ entries all at once).",
    video: "/lab/waddle.mp4",
    poster: "/lab/waddle.jpg",
  },
  {
    id: "habit-master",
    title: "F3 Habit Master",
    body: "Track daily habits, month long goals, and compete with friends. This one felt particularly good. I introduced Claude to my dad and helped him put this together for him and his workout group. Using Claude, xCode, and Supabase",
    video: "/lab/habit-master.mp4",
    poster: "/lab/habit-master.jpg",
  },
  {
    id: "calorie-tracker",
    title: "Calorie Tracker",
    body: "Log food by typing or by voice, and watch a daily ring fill up.",
    image: "/lab/calorie-tracker.jpg",
    imageAlt: "Calorie Tracker showing 1,370 of 1,900 calories and three meals",
    imageWidth: 2160,
    imageHeight: 1440,
    repoHref: "https://github.com/ethanwatsonj/calorie-tracker",
  },
  {
    id: "writer",
    title: "Writer",
    body: "A notes app that rewrites a sentence or paragraph with Apple Intelligence.",
    image: "/lab/writer.jpg",
    imageAlt: "Writer showing a list of notes beside an open note",
    imageWidth: 2160,
    imageHeight: 1440,
    repoHref: "https://github.com/ethanwatsonj/writer",
  },
  {
    id: "mic-up",
    title: "Mic-Up",
    body: "Import a video of a presentation and get AI-powered speaking feedback.",
    repoHref: "https://github.com/ethanwatsonj/Mic-Up",
  },
];

export function labItemHref(item: LabItem) {
  return item.href ?? `/lab/${item.id}`;
}

export function labItemHasPage(item: LabItem) {
  return !item.href;
}

export function getLabItem(id: string) {
  return labItems.find((item) => item.id === id);
}

export function labPageItems() {
  return labItems.filter(labItemHasPage);
}

export function labItemImages(item: LabItem) {
  if (item.images?.length) return item.images;
  if (item.image) return [item.image];
  return [];
}
