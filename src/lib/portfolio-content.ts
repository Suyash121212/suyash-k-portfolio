// The text of the About and Projects sections of the home page.

export const ABOUT = {
  heading: ["Developer", "by craft."],
  paragraphs: [
    "I'm Suyash Kakade, a software developer who enjoys turning rough ideas into products that feel quick, clear and dependable.",
    "I work across the whole stack: shaping the interface people touch, the services behind it and the data underneath, and I care about code that the next person can read without a guide.",
  ],
  focus: [
    { title: "Web applications", text: "Interfaces that load fast and stay easy to use." },
    { title: "APIs and services", text: "Plain, predictable back ends that are simple to build on." },
    { title: "Quality", text: "Tests, reviews and small releases that keep things stable." },
  ],
  tools: ["JavaScript", "TypeScript", "React", "Node.js", "SQL", "Git", "Linux"],
};

export type Project = {
  title: string;
  kind: string;
  year: string;
  text: string;
  tags: string[];
  /** Background class of the card's coloured panel. */
  tone: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Taskflow",
    kind: "Web app",
    year: "2026",
    text: "A shared task board that keeps a small team's work visible and moving.",
    tags: ["React", "TypeScript", "Realtime"],
    tone: "bg-ea-peach",
  },
  {
    title: "Shoply",
    kind: "Storefront",
    year: "2025",
    text: "An online shop with a quick product search and a three-step checkout.",
    tags: ["Node.js", "SQL", "Payments"],
    tone: "bg-ea-sage",
  },
  {
    title: "DevNotes",
    kind: "Tool",
    year: "2025",
    text: "A notes app for developers with Markdown, code blocks and instant search.",
    tags: ["Markdown", "Search", "Offline"],
    tone: "bg-ea-lilac",
  },
  {
    title: "Pulse",
    kind: "Dashboard",
    year: "2024",
    text: "A live dashboard that turns raw server numbers into charts anyone can read.",
    tags: ["Charts", "APIs", "Monitoring"],
    tone: "bg-ea-sky",
  },
];
