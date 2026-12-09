export const aboutMeta = {
  title: "About — Ethan Watson",
  description:
    "A pragmatic-yet-playful product designer and systems thinker.",
  portrait: {
    src: "/framer/7McuwtXgN63qu1OmznabyGiFEJ4.jpeg",
    width: 402,
    height: 612,
  },
  headline: "Design, in my eyes, is how software connects people.",
} as const;

export const aboutIntro = [
  "While stuck inside with an invisible disability during college, I downloaded Figma to stay connected with my brother by making Fortnite memes.",
  {
    before: "Design quickly blossomed into ",
    italics: ["the", "way"] as const,
    after:
      " to communicate with the people around me. For memes and products alike, I realized the more intention I crafted with resulted in deepening those connections.",
  },
  {
    before:
      "When I design now, it's for a lot more people, but that first time I made my brother laugh at a meme I made, or wowed a friend with an app idea, ",
    italic: "that's",
    after: " why I design.",
  },
] as const;

export const memeSection = {
  title: "If we work together, I *will* be making hyper-personalized memes",
  /** Bold spans the word between asterisks, matching Framer: I *will* */
  titleParts: {
    before: "If we work together, I *",
    bold: "will",
    after: "* be making hyper-personalized memes",
  },
  featuredVideo: "/framer/Jc5IMIGumw9moyNpzQovuZYNrI.mp4",
  featuredImage: {
    src: "/framer/d3OrTLGt16WlgcGdSaw5uCX0Fy0.png",
    width: 588,
    height: 588,
  },
  stickers: [
    {
      src: "/framer/kyeH4hB39DDdXwz6SIc4HGZFyOk.png",
      name: "Sharp-cookie",
      width: 139,
      height: 139,
    },
    {
      src: "/framer/tNL8wXLHoXRJuTtrVaTagGEPNQo.png",
      name: "Sim-love",
      width: 139,
      height: 139,
    },
    {
      src: "/framer/7p1hTI9sxAOZaYwVXUPxrQ4dECY.png",
      name: "I-heart-axis",
      width: 139,
      height: 139,
    },
  ],
} as const;

export const lifeSection = {
  title: "My life outside work looks a little like",
  body: "Days filled with sports, the outside, and planning events with friends!",
  photos: [
    {
      src: "/framer/sSJwCMVPFwjIz1tP1dcbu4fHvoI.png",
      width: 4021,
      height: 4021,
      span: "square" as const,
      /** Desktop DOM order; tablet reorders via CSS */
      order: { tablet: 0 },
      objectPosition: "center",
    },
    {
      src: "/framer/ppSkrKdoWGG0Vm1MYwGgs3Umgk.jpeg",
      width: 544,
      height: 544,
      span: "wide" as const,
      order: { tablet: 1 },
      objectPosition: "center",
    },
    {
      src: "/framer/kCxLO4KinrjegkjLvDgkMgwaggY.jpeg",
      width: 1000,
      height: 1000,
      span: "square" as const,
      order: { tablet: 3 },
      objectPosition: "center",
    },
    {
      src: "/framer/czAxNQwtEhaOrmOao2MDphPz9c.jpeg",
      width: 1022,
      height: 493,
      span: "panorama" as const,
      order: { tablet: 2 },
      objectPosition: "41.3% 55.7%",
    },
    {
      src: "/framer/gc6iHHPhXczppLESd68SvaM3fI.jpeg",
      width: 1024,
      height: 768,
      span: "square" as const,
      order: { tablet: 4 },
      objectPosition: "79.4% 55.9%",
    },
  ],
} as const;

export const contactSection = {
  title: "I'm only one call, email, or message away!",
  links: [
    {
      label: "Email",
      href: "mailto:ethanwatsonj88@gmail.com",
      external: false,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ethanjwatson/",
      external: true,
    },
    { label: "Twitter", href: "https://x.com/ethanwatsup", external: true },
    {
      label: "GitHub",
      href: "https://github.com/ethanwatsonj",
      external: true,
    },
  ],
} as const;
