import { Reveal } from "@/components/ui/reveal";
import { CONTACT_DETAILS } from "@/lib/contact-details";

import { SectionLabel } from "./section-label";

type Row = { label: string; value: string; href: string; external: boolean };

function contactRows(): Row[] {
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
  return rows;
}

export function ContactSection() {
  const rows = contactRows();
  return (
    <footer id="contact" aria-labelledby="contact-heading" className="bg-ea-ink text-ea-page">
      <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-4 pt-24 pb-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20 lg:px-10 lg:pt-36">
        <Reveal>
          <SectionLabel className="text-ea-page/60">Contact</SectionLabel>
          <h2
            id="contact-heading"
            className="mt-6 font-ea-display text-[clamp(3.5rem,11vw,9rem)] leading-[0.86] font-black tracking-[-0.05em] uppercase"
          >
            Let&rsquo;s <span className="text-ea-accent">talk.</span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-ea-page/70">
            Have a project, a role or an idea in mind? Reach out to me directly.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="divide-y divide-ea-page/15">
            {rows.map((row) => (
              <li key={row.label} className="py-6 first:pt-0">
                <p className="font-ea-mono text-xs tracking-[0.08em] text-ea-page/60 uppercase">
                  {row.label}
                </p>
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
        </Reveal>
      </div>

      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-ea-page/15 px-4 py-6 font-ea-mono text-xs tracking-[0.08em] text-ea-page/60 uppercase sm:px-6 lg:px-10">
        <p>Suyash Kakade · Software Developer</p>
        <a href="#top" className="underline-offset-4 hover:text-ea-page hover:underline">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
