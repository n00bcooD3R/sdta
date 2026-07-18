import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Sensotech Design & Automation (STDA)" },
      {
        name: "description",
        content:
          "Talk to STDA's engineers for quotes, technical consultations and 24/7 support.",
      },
      { property: "og:title", content: "Contact STDA" },
      {
        property: "og:description",
        content: "Request a quote or technical consultation from STDA's engineering team.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <SiteNav />

      {/* Glows */}
      <div className="pointer-events-none absolute -left-24 top-24 -z-10 size-[350px] rounded-full bg-primary/10 blur-[100px] transition-all dark:bg-primary/5" />
      <div className="pointer-events-none absolute right-12 bottom-12 -z-10 size-[400px] rounded-full bg-accent/8 blur-[120px] transition-all dark:bg-accent/5" />

      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold">
            § Contact / Engage
          </div>
          <h1 className="mt-4 max-w-3xl text-5xl font-extrabold leading-[0.95] tracking-tight md:text-7xl">
            Brief the engineering team.
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-12">
        <aside className="space-y-10 lg:col-span-4">
          {[
            ["Inquiries", ["solutions@stda.in", "+91 88846 76895"]],
            ["Regional HQ", ["2F9J+MPG, Karihobanahalli, Thigalarapalya", "Bengaluru, Karnataka 560058 · India"]],
            ["Service desk", ["24 / 7 remote diagnostics", "support@stda.in"]],
          ].map(([label, lines]) => (
            <div key={label as string}>
              <div className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold">
                {label as string}
              </div>
              <div className="mt-3 space-y-1 text-base">
                {(lines as string[]).map((l) => (
                  <div key={l}>{l}</div>
                ))}
              </div>
            </div>
          ))}

          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold">
              Google Rating
            </div>
            <div className="mt-3 flex items-center gap-3">
              <div className="text-3xl font-extrabold tracking-tight">5.0</div>
              <div className="flex flex-col">
                <span className="text-amber-400 font-sans text-sm">★★★★★</span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
                  1 Google Review
                </span>
              </div>
            </div>
          </div>
        </aside>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="space-y-6 border border-border bg-surface p-8 lg:col-span-7 lg:col-start-6 lg:p-12"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <Field label="Name" name="name" required />
            <Field label="Company" name="company" required />
            <Field label="Email" name="email" type="email" required />
            <Field label="Phone" name="phone" />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Project brief
            </label>
            <textarea
              name="brief"
              required
              rows={6}
              className="mt-2 w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>
          <button
            type="submit"
            className="bg-primary px-10 py-4 font-mono text-xs uppercase tracking-widest text-primary-foreground transition-all hover:bg-accent hover:text-accent-foreground cursor-pointer"
          >
            {submitted ? "Received — we'll be in touch ✓" : "Send brief →"}
          </button>
        </form>
      </section>

      <SiteFooter />
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
      />
    </div>
  );
}
