import { createFileRoute } from "@tanstack/react-router";

import portraitAsset from "@/assets/suyash-portrait.webp.asset.json";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExpertiseSection } from "@/components/sections/expertise-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import Elias from "@/components/ui/elias-author-hero";
import type { EliasProps } from "@/components/ui/elias-author-hero";
import { StackingSections } from "@/components/ui/stacking-sections";

const TITLE = "Suyash Kakade — Software Developer";
const DESCRIPTION =
  "Clean code and clear ideas for products people rely on. Suyash Kakade is a software developer building fast, reliable web products.";

const ogImage = /^https:\/\//.test(portraitAsset.url)
  ? [
      { property: "og:image", content: portraitAsset.url },
      { name: "twitter:image", content: portraitAsset.url },
    ]
  : [];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...ogImage,
    ],
    links: [{ rel: "preload", as: "image", href: portraitAsset.url, fetchPriority: "high" }],
  }),
  component: Index,
});

const BOOKS: NonNullable<EliasProps["books"]> = [
  {
    label: "The Latest Playbook",
    title: "Ship Small, Ship Often",
    coverLines: ["Ship", "small,", "ship", "often"],
    topics: ["Delivery", "Testing", "Flow"],
    art: "sunrise",
    colors: { cover: "#f8dccb", type: "#171412", spine: "#ff9f80" },
    chapter: "Chapter one",
    chapterTitle: "The smallest change",
    text: "The safest release is the one you can explain in a sentence. Small changes are easy to review, easy to test and easy to undo, so they reach people sooner and break less.",
  },
  {
    label: "Also by Suyash",
    title: "APIs That Age Well",
    coverLines: ["APIs", "that", "age", "well"],
    topics: ["Backend", "Design", "Scale"],
    art: "lamp",
    colors: { cover: "#d3e3d2", type: "#171412", spine: "#8fb59a" },
    chapter: "Chapter one",
    chapterTitle: "Boring is a feature",
    text: "A good interface is a promise you can keep for years. Name things plainly, return what was asked for, and change slowly; the teams building on top of you will thank you.",
  },
  {
    label: "Also by Suyash",
    title: "Notes on Readable Code",
    coverLines: ["Notes", "on read-", "able code"],
    topics: ["Clarity", "Craft", "Review"],
    art: "path",
    colors: { cover: "#e2daf0", type: "#171412", spine: "#b4a6d8" },
    chapter: "Chapter one",
    chapterTitle: "Written for the next reader",
    text: "Code is read far more often than it is written. The clever line saves a minute today and costs an hour later, so write the version a tired teammate can follow.",
  },
  {
    label: "Also by Suyash",
    title: "Fast by Default",
    coverLines: ["Fast", "by", "default"],
    topics: ["Speed", "Frontend", "Users"],
    art: "days",
    colors: { cover: "#d3e6f1", type: "#171412", spine: "#a3c8de" },
    chapter: "Chapter one",
    chapterTitle: "Every millisecond is a choice",
    text: "Speed is not a finishing touch; it is a habit. Measure first, send less, and do the slow work once, and a product feels quick long before anyone opens a profiler.",
  },
];

// Each section is a solid sheet that slides over the one before it.
const PANEL = "bg-ea-page shadow-[0_-30px_80px_rgb(0_0_0/0.3)]";

function Index() {
  const hero = (
    <Elias
      brand={{ name: "Suyash", href: "#top" }}
      navLinks={{
        left: [
          { label: "Home", href: "#top", active: true },
          { label: "About me", href: "#about" },
        ],
        right: [
          { label: "Projects", href: "#projects" },
          { label: "Expertise", href: "#expertise" },
        ],
      }}
      navCta={{ label: "Contact", href: "#contact" }}
      navStatus={{ label: "Now building", detail: "Something new" }}
      name={{ first: "Suyash", last: "Kakade" }}
      nameScale={{ first: 0.685, last: 1 }}
      intro={{
        roles: ["Developer", "Builder", "Engineer"],
        headline: ["Clean code and clear", "ideas for products", "people rely on."],
        description:
          "I design and build fast, reliable web applications, from the first sketch to the code that runs in production.",
      }}
      portrait={{
        src: portraitAsset.url,
        width: 1072,
        height: 1336,
        alt: "Suyash Kakade, in a dark blazer, white shirt and sunglasses",
      }}
      books={BOOKS}
      bookCard={{
        href: "#projects",
        open: "Open",
        close: "Close and show the next book",
        folio: "1",
      }}
      letter={{
        eyebrow: "A commit to tomorrow",
        greeting: "Dear tomorrow,",
        stamp: "Commit & push",
        postmark: "Tomorrow",
        seal: "S",
        sealing: "Shipped for tomorrow",
        messages: [
          "I will write the test before the fix and keep the change small.",
          "I will read the error message twice before I search for it.",
          "I will delete more code than I add and leave it clearer.",
          "I will ship one thing that makes someone's day a little faster.",
        ],
        counter: "Commit",
      }}
      socialLinks={[
        { label: "GitHub", href: "https://github.com/Suyash121212" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/suyash-kakade" },
        { label: "Twitter", href: "https://x.com" },
      ]}
    />
  );
  return (
    <div id="top" className="bg-ea-ink font-ea-sans text-ea-ink">
      <StackingSections
        panels={[
          { content: hero, className: "bg-ea-page" },
          { id: "about",     content: <AboutSection />,     className: PANEL },
          { id: "expertise", content: <ExpertiseSection />, className: PANEL },
          { id: "projects",  content: <ProjectsSection />,  className: PANEL },
          {
            id: "contact",
            content: <ContactSection />,
            className: "shadow-[0_-30px_80px_rgb(0_0_0/0.3)]",
          },
        ]}
      />
    </div>
  );
}
