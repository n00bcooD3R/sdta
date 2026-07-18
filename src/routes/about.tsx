import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Sensotech Design & Automation (STDA)" },
      {
        name: "description",
        content:
          "Sensotech Design and Automation: system integrators specializing in instrumentation, control and bespoke SPMs for OEMs and end-customers.",
      },
      { property: "og:title", content: "About STDA" },
      {
        property: "og:description",
        content:
          "Sixteen years of automation engineering, retrofitting and SPM manufacturing.",
      },
    ],
  }),
  component: AboutPage,
});

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div className="border-l border-border-strong pl-6">
      <div className="font-mono text-4xl font-bold">{n}</div>
      <div className="mt-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {l}
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <SiteNav />

      {/* Glows */}
      <div className="pointer-events-none absolute -left-24 top-24 -z-10 size-[350px] rounded-full bg-primary/10 blur-[100px] transition-all dark:bg-primary/5" />
      <div className="pointer-events-none absolute right-12 bottom-12 -z-10 size-[400px] rounded-full bg-accent/8 blur-[120px] transition-all dark:bg-accent/5" />

      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold">
            § About / Company
          </div>
          <h1 className="mt-4 max-w-3xl text-5xl font-extrabold leading-[0.95] tracking-tight md:text-7xl">
            Built on system integration. Driven by precision.
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            01 / Profile
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight">Who we are</h2>
        </div>
        <div className="space-y-6 text-base leading-relaxed text-foreground/85 lg:col-span-7 lg:col-start-6">
          <p>
            Sensotech Design and Automation is a technology-oriented company
            incorporated with the vision of becoming the leading provider of
            Instrumentation and Control Solutions to the automation industry.
          </p>
          <p>
            Over the years we have built deep expertise in designing and
            implementing solutions for OEMs and end-customers. Our core activity
            is system integration — increasingly the discipline that determines
            whether a factory runs efficiently or struggles.
          </p>
          <p>
            We have been involved with retro-fitting and services of existing
            SPMs for more than a decade, and now also manufacture new SPMs,
            leak testing machines, conveyors and CNC fixtures.
          </p>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-6 py-20 md:grid-cols-4">
          <Stat n="150+" l="Units Deployed" />
          <Stat n="60+" l="Active Clients" />
          <Stat n="16 YR" l="In Operation" />
          <Stat n="24/7" l="Support Cycle" />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            02 / Approach
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight">How we work</h2>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <ol className="divide-y divide-border border-y border-border">
            {[
              ["Consult", "Walk the line. Audit existing infrastructure, throughput targets and constraints."],
              ["Design", "CAD/CAM engineering, BOM definition, PLC architecture and safety classification."],
              ["Build", "In-house fabrication of SPMs, fixtures, panels and tooling — quality controlled."],
              ["Commission", "On-site installation, calibration, operator training and run-off acceptance."],
              ["Support", "Retrofits, spares and 24/7 remote diagnostics across the product life-cycle."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-8 py-6">
                <span className="font-mono text-sm text-primary font-bold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-base font-bold uppercase tracking-widest">{t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 md:flex-row md:items-center">
          <h2 className="max-w-xl text-3xl font-extrabold tracking-tight md:text-4xl">
            Have a system to specify? Talk to an engineer.
          </h2>
          <Link
            to="/contact"
            className="bg-primary px-10 py-5 font-mono text-xs uppercase tracking-widest text-primary-foreground transition-all hover:bg-accent hover:text-accent-foreground"
          >
            Start consultation →
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
