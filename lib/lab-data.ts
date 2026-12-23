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
];

export function labItemHasModal(item: LabItem) {
  return item.modal !== false;
}
