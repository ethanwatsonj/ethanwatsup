export const adminToolsMeta = {
  title: "Admin tools, pairing and analytics",
  role: "Founding Product Designer • PM, 3 Developers • Fall 2026",
  logo: "/framer/734Lrh7K4miVgm5nTGrwJSGY40.png",
  summary:
    "In the summer of 2026, McGraw Hill's Higher Education team decided to invest in their first dedicated platform for admins. I joined the team as the lead and sole designer, first focusing on growth and platform-agnostic tools like Multiple Course Pairing.",
  prototypeHref: "https://axis-hype.vercel.app",
  launchFilm: "/admin-tools/axis-launch-film.mp4",
  launchFilmPoster: "/admin-tools/axis-launch-film-poster.jpg",
  pairingVideo: "/admin-tools/bulk-pairing.mp4",
};

export const heroStats = [
  { value: "0 to 5 accounts", label: "Beta adopters" },
  { value: "~1 week to 32min", label: "API workflow completion speed" },
  { value: "32", label: "Initial NPS score" },
] as const;

export const stickyNav = [
  { label: "Back to Top", href: "#top" },
  { label: "Define", href: "#define" },
  { label: "Design", href: "#design" },
  { label: "Vision", href: "#vision" },
] as const;

export const pairingMetrics = [
  "Only one course could be paired at a time",
  "15 to 80 sections to pair per course, every semester",
  "A full week of work for many admins before classes start",
] as const;
