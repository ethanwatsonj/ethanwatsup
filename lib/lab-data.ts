export const labMeta = {
  title: "Lab",
} as const;

export const stickyNav = [
  { label: "1", href: "#section-1" },
  { label: "2", href: "#section-2" },
  { label: "3", href: "#section-3" },
] as const;

export const labSections = [
  {
    id: "section-1",
    title: "Figma Code Layers",
    body: "Introducing my design team to a new tool in Figma – Take an html page in a dev environment, bring that code into Figma, and we can now edit it from inside Figma.",
    video: "/lab/figma-code-layers-demo.mp4",
  },
  {
    id: "section-2",
    title: "Excitement generator for new student courses",
    body: "",
    videos: [
      "/lab/cred-anim-1.mp4",
      "/lab/cred-anim-2.mp4",
      "/lab/cred-anim-3.mp4",
    ],
  },
  {
    id: "section-3",
    title: "Heading",
    body: "Description text.",
  },
] as const;
