import { useMutation } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";

import { contactSchema } from "@/lib/contact";
import { sendContactMessage } from "@/lib/contact.functions";

const TITLE = "Contact — Suyash Kakade";
const DESCRIPTION =
  "Get in touch with Suyash Kakade, software developer. Send a message about a project, a role or an idea.";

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

type Field = "name" | "email" | "message";

const fieldClass =
  "w-full border-0 border-b border-ea-ink/25 bg-transparent px-0 py-3 font-ea-sans text-lg text-ea-ink placeholder:text-ea-muted/70 transition-colors focus:border-ea-accent focus:outline-hidden";
const labelClass = "font-ea-mono text-xs tracking-[0.08em] text-ea-muted uppercase";

function ContactPage() {
  const send = useServerFn(sendContactMessage);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [failed, setFailed] = useState(false);
  const mutation = useMutation({ mutationFn: send });
  const sent = mutation.data?.ok === true;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(event.currentTarget);
    const parsed = contactSchema.safeParse({
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      message: String(form.get("message") ?? ""),
      trap: String(form.get("company") ?? ""),
    });
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email" || key === "message") && !next[key]) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setFailed(false);
    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: (result) => setFailed(!result.ok),
        onError: () => setFailed(true),
      },
    );
  };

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
            Have a project, a role or an idea in mind? Send me a message and tell me a little about
            it.
          </p>
        </section>

        <section className="rounded-3xl bg-ea-paper p-6 sm:p-10">
          {sent ? (
            <div role="status" className="flex min-h-80 flex-col justify-center">
              <p className={labelClass}>Message sent</p>
              <h2 className="mt-4 font-ea-display text-4xl leading-none font-black tracking-[-0.04em] uppercase">
                Thank you.
              </h2>
              <p className="mt-4 text-lg text-ea-muted">Your message has been received.</p>
              <button
                type="button"
                onClick={() => mutation.reset()}
                className="mt-8 self-start font-ea-mono text-xs tracking-[0.08em] uppercase underline underline-offset-4"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
              <div>
                <label htmlFor="contact-name" className={labelClass}>
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={100}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={fieldClass}
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-2 text-sm text-ea-accent">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  Your email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className={fieldClass}
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-2 text-sm text-ea-accent">
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxLength={4000}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={`${fieldClass} resize-y`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-2 text-sm text-ea-accent">
                    {errors.message}
                  </p>
                )}
              </div>
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="contact-company">Company</label>
                <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              {failed && (
                <p role="alert" className="text-sm text-ea-accent">
                  Your message could not be sent. Please try again.
                </p>
              )}
              <button
                type="submit"
                disabled={mutation.isPending}
                className="inline-flex min-h-12 items-center justify-center self-start rounded-full bg-ea-ink px-8 font-ea-mono text-sm tracking-[0.06em] text-ea-page uppercase transition-colors hover:bg-ea-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ea-accent disabled:opacity-60"
              >
                {mutation.isPending ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
