// News: announcements and press coverage, all in one list, newest first.
// Each item is shown in its own box. source: who published it ("Soket" for
// our own announcements, or the outlet's name for press). href: a page on
// this site ("/...") or a full link to another site ("https://..."), which
// opens in a new tab.

export const NEWS_HERO = {
  label: "// NEWS",
  title: "News",
  description: "Announcements from Soket, and what others are saying about our work.",
};

// span: 2 makes a box full width (like the wide cards on the Blog page);
// leave it out for half-width boxes, two per row.
export const NEWS_ITEMS = [
  {
    // date and source are optional and show at the top left;
    // year (optional) shows at the top right.
    date: "December 1, 2026",
    title: "Soket AI raises $27M Seed Round to build frontier AI from India",
    description:
      "Soket AI launches the open weights of EKA-1, its 26-billion-parameter foundation model, designed and trained in India, and sets its sights on frontier scale.",
    href: "/news/eka-1-launch-and-seed-round",
    span: 2,
  },
  {
    date: "October 16, 2026",
    title: "Soket AI unveils LOOP Harness to advance India's frontier AI capabilities",
    description:
      "LOOP is an open-source harness designed to enable AI agents to work continuously for weeks, not minutes.",
    href: "/news/loop-harness-launch",
    span: 2,
  },
];

export const NEWS_MEDIA_CONTACT = {
  label: "// MEDIA CONTACT",
  title: "For press and media enquiries",
  description:
    "Journalists and media teams: write to us for interviews, comments, logos and other press material.",
  email: "media@soket.ai",
};
