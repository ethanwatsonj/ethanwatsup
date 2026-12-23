export const labMeta = {
  title: "Lab",
} as const;

export type LabItem = {
  id: string;
  title: string;
  body?: string;
  video?: string;
  videos?: readonly string[];
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  previewFit?: "cover" | "contain";
  /** When false, the block stays on the grid and does not open a modal. */
  modal?: boolean;
};

export const labItems: LabItem[] = [
  {
    id: "figma-code-layers",
    title: "Figma Code Layers",
    body: "Introducing my design team to a new tool in Figma – Take an html page in a dev environment, bring that code into Figma, and we can now edit it from inside Figma.",
    video: "/lab/figma-code-layers-demo.mp4",
    modal: true,
  },
  {
    id: "excitement-generator",
    title: "Excitement generator for new student courses",
    videos: [
      "/lab/cred-anim-1.mp4",
      "/lab/cred-anim-2.mp4",
      "/lab/cred-anim-3.mp4",
    ],
    modal: true,
  },
  {
    id: "axis-admin",
    title: "AXIS, the Admin Platform",
    body: "Coming soon",
    video: "/framer/4UNX0r9MYKw0eEs89ycm0vN4b0.mp4",
    modal: true,
  },
  {
    id: "weight-up",
    title: "Weight Up",
    body: "Work out with a friend over Messages",
    image: "/lab/weight-up.png",
    imageAlt: "Weight Up iMessage screens showing a shared workout",
    imageWidth: 1024,
    imageHeight: 997,
    modal: true,
  },
  {
    id: "usaid-myplan",
    title: "USAID MyPlan",
    body: "Connecting employees to their organization's gender equality initiatives",
    image: "/framer/86s96dHaw2h14vyCiC7sfshn0Q.png",
    imageAlt: "USAID MyPlan Best Practices Framework on desktop and mobile",
    imageWidth: 1920,
    imageHeight: 1080,
    modal: true,
  },
  {
    id: "pmel",
    title: "Pacific Marine Environmental Laboratory",
    body: "A refresh focused on how users view, navigate, and interact with PMEL.",
    image: "/framer/S64op2zh0pxlBnAktkQmwVADZLA.png",
    imageAlt: "Pacific Marine Environmental Laboratory homepage redesign",
    imageWidth: 2880,
    imageHeight: 2048,
    modal: true,
  },
  {
    id: "garmin-connect",
    title: "Garmin Connect",
    body: "Re-thinking how an app I use daily (Garmin Connect) could be more useful to me",
    video: "/framer/3jns1Efa8swU9s91o0nYhh7o.mp4",
    previewFit: "contain",
    modal: true,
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
    modal: true,
  },
  {
    id: "trackback",
    title: "Trackback",
    body: "Experiencing concerts, Protothon 2024",
    video: "/framer/K1EHDP9xNKUfbWAstRUrj02ZAlE.mp4",
    previewFit: "contain",
    modal: true,
  },
  {
    id: "telehealth",
    title: "Telehealth Appointments",
    body: "Connecting patients and providers through virtual appointments",
    video: "/framer/SiIge40dXXjy9aADjnhLEehfUY.mp4",
    modal: true,
  },
  {
    id: "artle",
    title: "Artle",
    body: "Bite-size art history lessons",
    video: "/framer/MSPwZXvlzirAQkvF3rRIht3ls2o.mp4",
    previewFit: "contain",
    modal: true,
  },
  {
    id: "map-animation",
    title: "Map Animation",
    body: "Associated with a Drug Data Research Center",
    video: "/framer/xaEDzBR7S0Hci8ERbsPqIV7kgP8.mp4",
    modal: true,
  },
];

export function labItemHasModal(item: LabItem) {
  return item.modal !== false;
}
