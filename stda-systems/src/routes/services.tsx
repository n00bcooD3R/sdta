import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Sensotech Design & Automation (STDA)" },
      {
        name: "description",
        content:
          "End-to-end industrial automation services: control panels, SPMs, retro-fitting, CNC fixtures, leak testing and commissioning.",
      },
      { property: "og:title", content: "STDA Services" },
      {
        property: "og:description",
        content:
          "From PLC architecture to on-site commissioning — full life-cycle automation services.",
      },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    n: "01",
    title: "Control Panel Manufacturing",
    body: "Design, wiring and testing of LV, MCC and PLC control panels to IEC standards with full schematic documentation.",
  },
  {
    n: "02",
    title: "Special Purpose Machines",
    body: "Concept-to-commission SPMs for assembly, marking, testing and material handling — built around your process.",
  },
  {
    n: "03",
    title: "Retro-fitting & Upgrades",
    body: "Modernize ageing machinery with new PLCs, drives and safety systems — extending asset life and uptime.",
  },
  {
    n: "04",
    title: "CNC Fixtures & Tooling",
    body: "Precision-machined fixtures and bespoke end-of-arm tooling for repeatable, high-tolerance production.",
  },
  {
    n: "05",
    title: "Leak Testing Systems",
    body: "Pressure-decay and mass-flow leak test benches integrated with automated load/unload stations.",
  },
  {
    n: "06",
    title: "Commissioning & Service",
    body: "On-site installation, run-off, operator training, spares supply and 24/7 diagnostics.",
  },
];

function ServicesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <SiteNav />

      {/* Glows */}
      <div className="pointer-events-none absolute -left-24 top-24 -z-10 size-[350px] rounded-full bg-primary/10 blur-[100px] transition-all dark:bg-primary/5" />
      <div className="pointer-events-none absolute right-12 bottom-12 -z-10 size-[400px] rounded-full bg-accent/8 blur-[120px] transition-all dark:bg-accent/5" />

      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold">
            § Services / Scope
          </div>
          <h1 className="mt-4 max-w-3xl text-5xl font-extrabold leading-[0.95] tracking-tight md:text-7xl">
            Full life-cycle automation.
          </h1>
          <p className="mt-8 max-w-xl text-base text-muted-foreground md:text-lg">
            From the first walk-through to long-term service contracts —
            STDA delivers every layer of the automation stack under one roof.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid grid-cols-1 border-l border-t border-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.n}
              className="group flex flex-col gap-6 border-b border-r border-border p-10 transition-all hover:bg-primary hover:text-primary-foreground"
            >
              <div className="font-mono text-xs text-primary font-bold group-hover:text-accent transition-colors">{s.n}</div>
              <h2 className="text-2xl font-extrabold tracking-tight">{s.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground group-hover:text-primary-foreground/80 transition-colors">
                {s.body}
              </p>
              <div className="mt-auto pt-6 font-mono text-[10px] uppercase tracking-widest opacity-60">
                Available pan-India
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 md:flex-row md:items-center">
          <h2 className="max-w-xl text-3xl font-extrabold tracking-tight md:text-4xl">
            Need a custom scope? Send us your specs.
          </h2>
          <Link
            to="/contact"
            className="bg-primary px-10 py-5 font-mono text-xs uppercase tracking-widest text-primary-foreground transition-all hover:bg-accent hover:text-accent-foreground"
          >
            Request quote →
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
