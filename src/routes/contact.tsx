import { createFileRoute, Link } from "@tanstack/react-router";

import { CONTACT_DETAILS } from "@/lib/contact-details";

const TITLE = "Contact — Suyash Kakade";
const DESCRIPTION =
  "Get in touch with Suyash Kakade, software developer, by email, phone or LinkedIn.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

const labelClass = "font-ea-mono text-xs tracking-[0.08em] text-ea-muted uppercase";

type Row = { label: string; value: string; href: string; external: boolean };

function ContactPage() {
  const { email, phone, linkedin } = CONTACT_DETAILS;
  const rows: Row[] = [];
  if (email) rows.push({ label: "Email", value: email, href: `mailto:${email}`, external: false });
  if (phone) {
    rows.push({
      label: "Phone",
      value: phone,
      href: `tel:${phone.replace(/[^\d+]/g, "")}`,
      external: false,
    });
  }
  if (linkedin) {
    rows.push({
      label: "LinkedIn",
      value: linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
      href: linkedin,
      external: true,
    });
  }

  return (
    <div className="min-h-svh bg-ea-page font-ea-sans text-ea-ink">
      <header className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 py-6 sm:px-6 lg:px-10">
        <Link
          to="/"
          className="font-ea-display text-2xl leading-none font-black tracking-[-0.045em] text-ea-accent uppercase"
        >
          Suyash
        </Link>
        <Link
          to="/"
          className="font-ea-mono text-xs tracking-[0.08em] text-ea-ink uppercase underline-offset-4 hover:underline"
        >
          ← Back home
        </Link>
      </header>

      <main className="mx-auto grid w-full max-w-[1440px] gap-12 px-4 pt-8 pb-24 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20 lg:px-10 lg:pt-16">
        <section>
          <p className={labelClass}>
            <span aria-hidden className="text-ea-accent">
              ●{" "}
            </span>
            Contact
          </p>
          <h1 className="mt-6 font-ea-display text-[clamp(3.5rem,11vw,9rem)] leading-[0.86] font-black tracking-[-0.05em] uppercase">
            Let&rsquo;s <span className="text-ea-accent">talk.</span>
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-ea-muted">
            Have a project, a role or an idea in mind? Reach out to me directly.
          </p>
        </section>

        <section className="rounded-3xl bg-ea-paper p-6 sm:p-10">
          <ul className="divide-y divide-ea-ink/15">
            {rows.map((row) => (
              <li key={row.label} className="py-6 first:pt-0 last:pb-0">
                <p className={labelClass}>{row.label}</p>
                <a
                  href={row.href}
                  {...(row.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="mt-2 inline-block text-xl font-medium break-all underline-offset-4 transition-colors hover:text-ea-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ea-accent sm:text-2xl"
                >
                  {row.value}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
