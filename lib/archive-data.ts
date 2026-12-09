export type ArchiveItem = {
  title: string;
  blurb?: string;
  href?: string;
  image?: string;
  video?: string;
  external?: boolean;
};

/** Cards from artifacts/framer-pages/archive.html */
export const archiveItems: ArchiveItem[] = [
  {
    title: "Knowt Streaks",
    blurb: "Motivating learners to maintain consistent study habits",
    href: "/knowt-streaks",
    image: "/framer/cUVTj9Jap4RBVKYSiZM5vI5NqYQ.png",
  },
  {
    title: "USAID MyPlan",
    blurb: "Connecting employees to their organization's gender equality initiatives",
    href: "/my-plan",
    image: "/framer/86s96dHaw2h14vyCiC7sfshn0Q.png",
  },
  {
    title: "Pacific Marine Environmental Laboratory",
    href: "/ARCHIVE/pacific-marine-environmental-laboratory",
    image: "/framer/S64op2zh0pxlBnAktkQmwVADZLA.png",
  },
  {
    title: "Garmin Connect",
    blurb:
      "Re-thinking how an app I use daily (Garmin Connect) could be more useful to me",
    video: "/framer/3jns1Efa8swU9s91o0nYhh7o.mp4",
  },
  {
    title: "Safety Spotlight",
    blurb: "Providing parents with school security details",
    href: "https://www.figma.com/proto/WwV6RZN9Nc8nbXtGPx1Yqf/Motorola-Design-Challenge?page-id=0%3A1&node-id=13-457&viewport=365%2C292%2C0.15&t=z7ipBnoIgUNuGjsE-1&scaling=scale-down&starting-point-node-id=13%3A441",
    image: "/framer/mTaREWDbWEtmKfmDhTUmqfNTPTU.png",
    external: true,
  },
  {
    title: "Trackback",
    blurb: "Experiencing concerts, Protothon 2024",
    video: "/framer/K1EHDP9xNKUfbWAstRUrj02ZAlE.mp4",
  },
  {
    title: "Telehealth Appointments",
    blurb: "Connecting patients and providers through virtual appointments",
    href: "/healthcare-video",
    video: "/framer/SiIge40dXXjy9aADjnhLEehfUY.mp4",
  },
  {
    title: "Artle",
    blurb: "Bite-size art history lessons",
    video: "/framer/MSPwZXvlzirAQkvF3rRIht3ls2o.mp4",
  },
  {
    title: "Map Animation",
    blurb: "Associated with a Drug Data Research Center",
    video: "/framer/xaEDzBR7S0Hci8ERbsPqIV7kgP8.mp4",
  },
];
