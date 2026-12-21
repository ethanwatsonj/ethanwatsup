export const grabbitMeta = {
  title: "Grabbit: Screen Capture, Annotator, and Organizer",
  summary:
    "As the bar rises, so should your organization and communication with teammates.",
  downloadLabel: "Download v0.1 (Apple Silicon)",
  downloadHref:
    "https://github.com/ethanwatsonj/Grabbbit/releases/latest/download/Grabbit.dmg",
  followLabel: "Follow on X",
  followHref: "https://x.com/ethanwatsup",
  heroVideo: "/framer/NZHSYQqn63bg8ldOZDyfmQdPFUg.mp4",
} as const;

export const stickyNav = [
  { label: "December 2026", href: "#december-2026" },
  { label: "October 2026", href: "#october-2026" },
  { label: "Summer 2026", href: "#summer-2026" },
] as const;

export const featureCards = [
  {
    title: "Screen Capture",
    body: "Screenshot or recording, region or window, annotated or not.",
    src: "/framer/Ht5xLcVLKvPGdTt9FyLrqcLGrb8.png",
    width: 932,
    height: 1142,
  },
  {
    title: "Group by Projects",
    body: "Organize image and video files within iCloud or local.",
    src: "/framer/hq2eNAu8qDxAYeNQtVVh7CJUgdU.png",
    width: 932,
    height: 1142,
  },
  {
    title: "LLM and Gemini API",
    body: "Organize and rename files using local LLMs or API key.",
    src: "/framer/Trwc8TaNqUceJmi7LIYhFpmwuAM.png",
    width: 932,
    height: 1142,
  },
] as const;

export const featureSections = [
  {
    title: "Bulk organizing and renaming, with Apple Foundation Models",
    body: "Free Apple Foundation Model, or connect your own API key.",
    media: {
      kind: "video" as const,
      src: "/framer/2GicpeMfsr5kmLKisgEKTv8AGc.mp4",
    },
  },
  {
    title: "Spotlighting content you care about",
    body: null,
    media: {
      kind: "video" as const,
      src: "/framer/Jh6Waq5RVuUNzPutSuosHWkE.mp4",
    },
  },
  {
    title: "Zooming in during video",
    body: null,
    media: {
      kind: "video" as const,
      src: "/framer/PBLZFndnEW3TmcE8EyghQcauI.mp4",
    },
  },
] as const;

export const etcSection = {
  title: "Etc",
  image: {
    src: "/framer/O7AxfwCuPOoJvRvnP7yt7NSjO0I.png",
    width: 1372,
    height: 378,
  },
  video: "/framer/rH5STNNoxh5FI8eYnCbYqZSgRgk.mp4",
} as const;

export const fileSuggestionSection = {
  title: "Made file suggestion name seamless",
  body: "When I worked on the mobile app, users resonated more with a file suggestion that was there to start. Previously, I had it as a manual action, To Tidy.",
  after: {
    label: "After",
    src: "/grabbit/file-suggestion-after.mp4",
    topCrop: {
      sourceWidth: 3164,
      y: 76,
      height: 138,
      gap: 48,
      panes: [
        { x: 652, width: 1184 },
        { x: 2988, width: 64 },
      ],
    },
  },
  before: {
    label: "Before",
    src: "/grabbit/file-suggestion-before.png",
    alt: "Previous manual Tidy button and Accept Suggestion bar for renaming files",
    width: 1244,
    height: 126,
  },
} as const;

export const iosSection = {
  title: "Grabbit is an iOS app, too!",
  body: "Organize your same iCloud folders and files on the go.",
  video: "/framer/a065q2XglSWZvh4thDSGSsepGY.mp4",
} as const;
