export type CompletedProject = {
  name: string;
  href: string;
  detail: string;
  /** Public path or remote image. Leave empty until a thumbnail is available. */
  image?: string;
  tags?: string[];
  category?: string;
};

/**
 * Live websites Bari Digital has identified as its own development work.
 * Add a project by appending an object: name, href, detail, and optional image, tags, and category.
 */
export const developedWebsites: CompletedProject[] = [
  {
    name: "Life Through Lens",
    href: "https://lifethroughlens.pages.dev/",
    detail: "A visual storytelling site for a photography and film studio in Kolkata.",
    image: "/work/life-through-lens.png",
    category: "Website",
  },
  {
    name: "Little Galaxies",
    href: "https://littlegalaxies-play.pages.dev/",
    detail: "A playschool and daycare site for families in Topsia, Kolkata.",
    image: "/work/little-galaxies.png",
    category: "Website",
  },
  {
    name: "Red Jarvis",
    href: "https://redjarvis.pages.dev/",
    detail: "A studio site for an independent design and build practice.",
    image: "/work/red-jarvis.png",
    category: "Website",
  },
  {
    name: "HomeFix",
    href: "https://homefix-seven-ashen.vercel.app/",
    detail: "A home-repair site where a visitor can request plumbing, electrical, or carpentry in Kolkata.",
    image: "/work/homefix.png",
    category: "Website",
  },
  {
    name: "Kingland Waffle",
    href: "https://www.kinglandwaffle.com/",
    detail: "A late-night Belgian waffle café site in Park Circus, Kolkata, with a menu and online ordering.",
    image: "/work/kingland-waffle.jpg",
    category: "Website",
  },
  {
    name: "Crimson Jarvis",
    href: "https://crimsonjarvis.pages.dev/",
    detail: "A studio site for Crimson Jarvis, an independent creative and digital product practice in Kolkata.",
    image: "/work/crimson-jarvis.jpg",
    category: "Website",
  },
];
