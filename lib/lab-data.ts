export const labMeta = {
  title: "Lab",
} as const;

export const archiveMeta = {
  title: "Archive",
  href: "/lab/archive",
} as const;

export type LabItem = {
  id: string;
  /** Set to true to take an unfinished item off the live site: no card, and its page is not found. It still shows on localhost. */
  hidden?: boolean;
  /** Set to true to show the item on the Archive page instead of the Lab. Its own page keeps its address. */
  archived?: boolean;
  title: string;
  body?: string;
  /** Turns these words of the body into a link on the item's own page. */
  bodyLink?: { text: string; href: string };
  video?: string;
  /** Shows only the device in the video, with no background or controls. The mask is an image of its outline. */
  videoCutout?: { mask: string; width: number; height: number };
  videos?: readonly string[];
  /** A still for the video. When set, the Lab grid shows it instead of the other media. */
  poster?: string;
  /** Set to false for videos that should wait for the visitor to press play. */
  autoPlay?: boolean;
  /** Set to true for longer videos, to show the player controls on the item's own page. */
  videoControls?: boolean;
  /** A 3:2 version for the Lab grid, with the background part of the video so it fills the card. */
  cardVideo?: string;
  /** A 3:2 still for the Lab grid only. The item's own page keeps its other media. */
  cardImage?: string;
  /** 1200×630 preview in public/og, shown when someone shares the page's link. */
  shareImage?: string;
  /** Width divided by height. Set it for phone recordings, so the whole video fits on a desktop screen. */
  phoneVideoRatio?: number;
  /** Widest the video gets on the item's own page, in pixels. Set it when the file is too small to fill the column. */
  videoMaxWidth?: number;
  /** Shown under the other media on the item's own page, not on the Lab grid. */
  pageVideo?: string;
  pageVideoPoster?: string;
  /** For a pageVideo cropped to the phone's screen: no card, only the card line around the screen. In video pixels. */
  pageVideoPhone?: { width: number; height: number; cornerRadius: number };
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
  /** Videos on one page, one under the other, each with its own heading and text. */
  sections?: readonly LabSection[];
  href?: string;
  /** Public GitHub repository, linked from a button under the text. */
  repoHref?: string;
  /** Live website, linked from a button under the text. */
  siteHref?: string;
  /** Text of the live website button, when "View live site" doesn't fit. */
  siteLabel?: string;
  /** Stills shown under the other media on the item's own page, not on the Lab grid. */
  pageImages?: readonly {
    src: string;
    alt: string;
    width: number;
    height: number;
  }[];
  /** Cards on a light background on the item's own page. On desktop they sit to the right of the other media. */
  widgets?: readonly {
    src: string;
    alt: string;
    width: number;
    height: number;
  }[];
};

export type LabSection = {
  id: string;
  title: string;
  body: string;
  video: string;
  poster: string;
  autoPlay?: boolean;
  videoControls?: boolean;
};

export const labItems: LabItem[] = [
  {
    id: "grabbit-mobile",
    title: "Grabbit Mobile",
    shareImage: "/og/lab-grabbit-mobile.jpg",
    body: "Grabbit's iOS companion",
    bodyLink: { text: "Grabbit's", href: "/grabbit" },
    image: "/lab/grabbit-mobile/card.jpg",
    imageAlt: "Grabbit’s library on an iPhone, in front of a blue pixel bunny",
    imageWidth: 1440,
    imageHeight: 960,
  },
  {
    id: "weight-up",
    title: "Weight Up",
    shareImage: "/og/lab-weight-up.jpg",
    body: "Work out with a friend over Messages",
    image: "/lab/weight-up.png",
    imageAlt: "Weight Up iMessage screens showing a shared workout",
    imageWidth: 1024,
    imageHeight: 997,
    previewFit: "contain",
    pageVideo: "/lab/weight-up-phone.mp4",
    pageVideoPhone: { width: 592, height: 1292, cornerRadius: 70 },
    phoneVideoRatio: 2160 / 1440,
    pageVideoPoster: "/lab/weight-up-phone.jpg",
    repoHref: "https://github.com/ethanwatsonj/up-lifting",
  },
  {
    id: "educational-videos",
    title: "Educational videos",
    shareImage: "/og/lab-educational-videos.jpg",
    card: "text",
    sections: [
      {
        id: "figma-code-layers",
        title: "Figma Code Layers",
        body: "Introducing my design team to a new tool in Figma — take an html page in a dev environment, bring that code into Figma, now edit it inside Figma.",
        video: "/lab/figma-code-layers-demo.mp4",
        poster: "/lab/figma-code-layers-preview.png",
        autoPlay: false,
        videoControls: true,
      },
      {
        id: "figma-skill",
        title: "First Figma Skill for a design team of 10+",
        body: "Figma Skill that gathers comparisons across platforms on features and nomenclature. Gives suggestion on tone in alerts, copy, and more.",
        video: "/lab/figma-skill-demo.mp4",
        poster: "/lab/figma-skill-preview.jpg",
        autoPlay: false,
        videoControls: true,
      },
    ],
  },
  {
    id: "knowt-streaks",
    title: "Knowt Streaks",
    body: "Motivating learners to maintain consistent study habits",
    cardImage: "/lab/knowt-streaks-card.jpg",
    image: "/framer/3PAnngtYzBgi3ns5XV1mQabE.png",
    imageAlt: "Knowt Streaks screens for home, streak progress, and goals",
    imageWidth: 2400,
    imageHeight: 1350,
    href: "/knowt-streaks",
  },
  {
    id: "usaid-myplan",
    title: "USAID MyPlan",
    shareImage: "/og/lab-usaid-myplan.jpg",
    body: "Connecting employees to their organization's gender equality initiatives",
    image: "/framer/86s96dHaw2h14vyCiC7sfshn0Q.png",
    imageAlt: "USAID MyPlan Best Practices Framework on desktop and mobile",
    imageWidth: 1920,
    imageHeight: 1080,
  },
  {
    id: "kom",
    title: "Kom",
    shareImage: "/og/lab-kom.jpg",
    body: "The browser centered around the people, interests, and passions you care about.",
    cardImage: "/lab/kom-card-garden.jpg",
    image: "/lab/kom.jpg",
    imageAlt: "Kom browser showing a board of saved links called My Communities",
    imageWidth: 2400,
    imageHeight: 1522,
    siteHref: "https://kom-browser.vercel.app",
    siteLabel: "View Demo",
  },
  {
    id: "faire",
    title: "Faire",
    shareImage: "/og/lab-faire.jpg",
    body: "Remixing Workouts for Distance Runners",
    image: "/lab/faire/cover.png",
    imageAlt: "The Faire logo on a blue gradient, with the line A Running Calendar",
    imageWidth: 2880,
    imageHeight: 1340,
  },
  {
    id: "paper-people",
    title: "Paper People",
    shareImage: "/og/lab-paper-people.jpg",
    body: "Making an Interactive Learning Experience and Identity About Experimental Typography",
    image: "/lab/paper-people/banner.png",
    imageAlt: "The Paper logo in colored blocks beside outlines of three typographic marks",
    imageWidth: 2560,
    imageHeight: 800,
    cardImage: "/lab/paper-people/card-close-up.jpg",
  },
  {
    id: "music",
    title: "I like to make music, too 🫢",
    shareImage: "/og/lab-music.jpg",
    card: "text",
  },
  {
    id: "axis-admin",
    archived: true,
    title: "AXIS, the Admin Platform",
    shareImage: "/og/lab-axis-admin.jpg",
    body: "Coming soon",
    video: "/framer/4UNX0r9MYKw0eEs89ycm0vN4b0.mp4",
  },
  {
    id: "artle",
    archived: true,
    title: "Artle",
    shareImage: "/og/lab-artle.jpg",
    body: "Bite-size art history lessons. Designed the first concept of National Gallery of Art's Artle game.",
    video: "/lab/artle.mp4",
    cardVideo: "/lab/artle-card.mp4",
    phoneVideoRatio: 1374 / 1656,
    previewBackground: "#f7f7f7",
    siteHref: "https://www.nga.gov/artle/january-11-2026",
  },
  {
    id: "pmel",
    archived: true,
    title: "Pacific Marine Environmental Laboratory",
    shareImage: "/og/lab-pmel.jpg",
    body: "A refresh focused on how users view, navigate, and interact with PMEL.",
    image: "/framer/S64op2zh0pxlBnAktkQmwVADZLA.png",
    imageAlt: "Pacific Marine Environmental Laboratory homepage redesign",
    imageWidth: 2880,
    imageHeight: 2048,
  },
  {
    id: "map-animation",
    archived: true,
    title: "SR-DDRC",
    shareImage: "/og/lab-map-animation.jpg",
    body: "I designed the website and identity for the Southern Regional Drug Data Research Center, including this animated map.",
    video: "/framer/xaEDzBR7S0Hci8ERbsPqIV7kgP8.mp4",
    videoMaxWidth: 450,
    siteHref: "https://srddrc.com/home",
    pageImages: [
      {
        src: "/lab/ddrc-home.jpg",
        alt: "Drug Data Research Center home page with the logo, navigation, and map of southern states",
        width: 2400,
        height: 1798,
      },
      {
        src: "/lab/ddrc-datasets.jpg",
        alt: "Dataset Library page with filters and six dataset cards",
        width: 2400,
        height: 2000,
      },
      {
        src: "/lab/ddrc-updates.jpg",
        alt: "Home page sections showing research updates and the groups the center serves",
        width: 2400,
        height: 2445,
      },
    ],
  },
  {
    id: "garmin-connect",
    archived: true,
    title: "Garmin Connect",
    shareImage: "/og/lab-garmin-connect.jpg",
    body: "Re-thinking how an app I use daily could be more useful.",
    video: "/lab/garmin-connect-phone.mp4",
    videoCutout: {
      mask: "/lab/garmin-connect-phone-mask.png",
      width: 766,
      height: 1574,
    },
    cardImage: "/lab/garmin-connect-card-photo-3.jpg",
    widgets: [
      {
        src: "/lab/garmin-connect-pace.png",
        alt: "Line chart of pace during a run, with one point marked 9:51 min/mi",
        width: 1332,
        height: 1137,
      },
      {
        src: "/lab/garmin-connect-heart-rate.png",
        alt: "Bar chart of heart rate ranges during a run",
        width: 1332,
        height: 1137,
      },
      {
        src: "/lab/garmin-connect-elevation-2.png",
        alt: "Dashed line chart of elevation during a run",
        width: 1332,
        height: 1137,
      },
      {
        src: "/lab/garmin-connect-elevation-selected-2.png",
        alt: "Line chart of elevation during a run, with one point marked 110M",
        width: 1332,
        height: 1137,
      },
      {
        src: "/lab/garmin-connect-run-summary.png",
        alt: "Summary of a 5 mile run at Duke Campus with time, pace, average heart rate and score",
        width: 1332,
        height: 609,
      },
      {
        src: "/lab/garmin-connect-map.jpg",
        alt: "Map of the run's route, colored by pace",
        width: 1170,
        height: 535,
      },
    ],
    previewBackground: "#a0ac9e",
  },
  {
    id: "excitement-generator",
    archived: true,
    title: "Introducing new badges and new onboarding",
    shareImage: "/og/lab-excitement-generator.jpg",
    videos: [
      "/lab/cred-anim-1.mp4",
      "/lab/cred-anim-2.mp4",
      "/lab/cred-anim-3.mp4",
    ],
  },
  {
    id: "safety-spotlight",
    archived: true,
    title: "Safety Spotlight",
    shareImage: "/og/lab-safety-spotlight.jpg",
    body: "Providing parents with school security details",
    video: "/lab/safety-spotlight.mp4",
    cardVideo: "/lab/safety-spotlight-card.mp4",
    phoneVideoRatio: 1336 / 1748,
    previewBackground: "#f6f8ff",
  },
  {
    id: "trackback",
    archived: true,
    title: "Trackback",
    shareImage: "/og/lab-trackback.jpg",
    body: "Experiencing concerts, Protothon 2024",
    video: "/lab/trackback.mp4",
    cardVideo: "/lab/trackback-card.mp4",
    phoneVideoRatio: 1036 / 1730,
    previewBackground: "#fafaff",
  },
  {
    id: "telehealth",
    archived: true,
    title: "Telehealth Appointments",
    shareImage: "/og/lab-telehealth.jpg",
    body: "Connecting patients and providers through virtual appointments",
    video: "/lab/telehealth.mp4",
  },
  {
    id: "shorts-blocker",
    archived: true,
    title: "Shorts Blocker, a Safari iOS extension",
    shareImage: "/og/lab-shorts-blocker.jpg",
    body: "I was watching WAY too many shorts and didn't want to mess with a bunch of 3 star rated apps with paywalls.",
    images: [
      "/lab/shorts-blocker-setup-full.png",
      "/lab/shorts-blocker-blocked-full.png",
    ],
    imageAlts: [
      "Shorts Blocker setup screen in Safari",
      "YouTube Shorts blocked screen in Safari",
    ],
    imageWidth: 1206,
    imageHeight: 2622,
    repoHref: "https://github.com/ethanwatsonj/shorts-blocker",
  },
  {
    id: "suro",
    archived: true,
    title: "Suro",
    shareImage: "/og/lab-suro.jpg",
    body: "A personal design system. Its colors come from Grabbit, and other projects can copy its components in.",
    image: "/lab/suro.jpg",
    imageAlt: "Suro design system page showing button, input and checkbox components",
    imageWidth: 2160,
    imageHeight: 1440,
    siteHref: "https://suro-ten.vercel.app",
    siteLabel: "View System",
  },
  {
    id: "agenda-inbox",
    archived: true,
    title: "Agenda Inbox",
    shareImage: "/og/lab-agenda-inbox.jpg",
    body: "Drag an invite onto your day to schedule it.",
    video: "/lab/agenda-inbox.mp4",
    poster: "/lab/agenda-inbox.jpg",
    repoHref: "https://github.com/ethanwatsonj/meetingcommit",
  },
  {
    id: "waddle",
    archived: true,
    title: "Waddle",
    shareImage: "/og/lab-waddle.jpg",
    body: "The Got2Go Google Maps Shared List is a lifesaver in NYC, so I built a wrapper that loads places dynamically (Shared Lists load 1000+ entries all at once).",
    video: "/lab/waddle.mp4",
    phoneVideoRatio: 2160 / 1440,
    poster: "/lab/waddle.jpg",
  },
  {
    id: "habit-master",
    archived: true,
    title: "F3 Habit Master",
    shareImage: "/og/lab-habit-master.jpg",
    body: "Track daily habits, month long goals, and compete with friends. This one felt particularly good. I introduced Claude to my dad and helped him put this together for him and his workout group. Using Claude, xCode, and Supabase",
    video: "/lab/habit-master.mp4",
    phoneVideoRatio: 2160 / 1440,
    poster: "/lab/habit-master.jpg",
  },
  {
    id: "calorie-tracker",
    archived: true,
    title: "Calorie Tracker",
    shareImage: "/og/lab-calorie-tracker.jpg",
    body: "Log food by typing or by voice, and watch a daily ring fill up.",
    image: "/lab/calorie-tracker.jpg",
    imageAlt: "Calorie Tracker showing 1,370 of 1,900 calories and three meals",
    imageWidth: 2160,
    imageHeight: 1440,
    repoHref: "https://github.com/ethanwatsonj/calorie-tracker",
  },
  {
    id: "writer",
    archived: true,
    title: "Writer",
    shareImage: "/og/lab-writer.jpg",
    body: "A notes app that rewrites a sentence or paragraph with Apple Intelligence.",
    image: "/lab/writer.jpg",
    imageAlt: "Writer showing a list of notes beside an open note",
    imageWidth: 2160,
    imageHeight: 1440,
    repoHref: "https://github.com/ethanwatsonj/writer",
  },
  {
    id: "poised",
    archived: true,
    title: "Poised",
    shareImage: "/og/lab-poised.jpg",
    body: "Import a video of a presentation and get AI-powered speaking feedback.",
    video: "/lab/mic-up.mp4",
    previewFit: "contain",
    previewBackground: "#000000",
    repoHref: "https://github.com/ethanwatsonj/Mic-Up",
  },
];

/** Hidden items still show on localhost, so they can be worked on. */
export const visibleLabItems = labItems.filter(
  (item) => !item.hidden || process.env.NODE_ENV === "development",
);

export const labGridItems = visibleLabItems.filter((item) => !item.archived);

export const archiveItems = visibleLabItems.filter((item) => item.archived);

export function labItemHref(item: LabItem) {
  return item.href ?? `/lab/${item.id}`;
}

export function labItemHasPage(item: LabItem) {
  return !item.href;
}

export function getLabItem(id: string) {
  return visibleLabItems.find((item) => item.id === id);
}

export function labPageItems() {
  return visibleLabItems.filter(labItemHasPage);
}

export function labItemImages(item: LabItem) {
  if (item.images?.length) return item.images;
  if (item.image) return [item.image];
  return [];
}
