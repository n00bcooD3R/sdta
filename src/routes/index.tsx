import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import heroImg from "@/assets/hero-robotic-arm.jpg";
import capCnc from "@/assets/cap-cnc.jpg";
import capPickPlace from "@/assets/cap-pickplace.jpg";
import capPlc from "@/assets/cap-plc.jpg";
import capConveyor from "@/assets/cap-conveyor.jpg";
import capVision from "@/assets/cap-vision.jpg";
import capPress from "@/assets/cap-press.jpg";
import capEoat from "@/assets/cap-eoat.jpg";
import capSafety from "@/assets/cap-safety.jpg";
import capMotion from "@/assets/cap-motion.jpg";
import capEngineering from "@/assets/cap-engineering.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sensotech Design & Automation (STDA) — Precision Industrial Automation & Control" },
      {
        name: "description",
        content:
          "Sensotech Design and Automation (STDA) engineers SPMs, control panels, CNC fixtures, leak testing and pick-and-place automation for high-throughput manufacturing.",
      },
      { property: "og:title", content: "STDA — Precision Industrial Automation" },
      {
        property: "og:description",
        content:
          "Bespoke automation, instrumentation and control systems for aerospace, automotive and pharma manufacturing.",
      },
      { property: "og:image", content: heroImg },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: HomePage,
});

const capabilities = [
  { title: "CNC Machining Fixtures", spec: "Tolerance ± 0.005 mm", img: capCnc },
  { title: "Pick & Place Automation", spec: "High-speed logistics", img: capPickPlace },
  { title: "Control Panels & PLC", spec: "Siemens / Rockwell / Mitsubishi", img: capPlc },
  { title: "Conveyors & Hoppers", spec: "Modular transport", img: capConveyor },
  { title: "Measurement & Vision", spec: "Multi-gauging systems", img: capVision },
  { title: "Hydraulic & Servo Press", spec: "Up to 500 tons", img: capPress },
  { title: "Custom EOA Tooling", spec: "Bespoke end-effectors", img: capEoat },
  { title: "Safety & Light Curtains", spec: "ISO 13849 compliant", img: capSafety },
  { title: "Servo & Motion Control", spec: "Multi-axis synchronization", img: capMotion },
  { title: "Engineering & Commissioning", spec: "Full CAD / CAM cycle", img: capEngineering },
];

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <SiteNav />

      {/* HERO */}
      <section className="relative border-b border-border overflow-hidden">
        {/* Tech Ambient Glow Elements */}
        <div className="pointer-events-none absolute -left-24 top-24 -z-10 size-[350px] rounded-full bg-primary/10 blur-[100px] transition-all dark:bg-primary/5" />
        <div className="pointer-events-none absolute right-12 bottom-12 -z-10 size-[400px] rounded-full bg-accent/8 blur-[120px] transition-all dark:bg-accent/5" />
        
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 pt-20 pb-28 lg:grid-cols-2 lg:pt-24 lg:pb-32">
          <div className="stda-reveal">
            <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-widest">
              <div className="flex items-center gap-2 text-primary font-bold">
                <span className="size-1.5 animate-pulse bg-accent rounded-full" />
                Industrial Automation · Since 2008
              </div>
              <span className="hidden text-border-strong md:inline">|</span>
              <div className="flex items-center gap-1 text-foreground/85">
                <span className="text-amber-400 font-sans text-xs">★★★★★</span>
                <span className="ml-1">5.0 (1 Google Review)</span>
              </div>
            </div>
            <h1 className="mb-8 text-balance text-5xl font-extrabold leading-[0.9] tracking-tight md:text-7xl lg:text-8xl">
              ENGINEERED
              <br />
              PRECISION.
            </h1>
            <p className="mb-10 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
              STDA designs and integrates Special Purpose Machines, control panels
              and bespoke industrial automation for high-throughput manufacturing.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="bg-primary px-8 py-4 font-mono text-xs uppercase tracking-widest text-primary-foreground transition-all hover:bg-accent hover:text-accent-foreground"
              >
                Request Quote
              </Link>
              <Link
                to="/services"
                className="border border-border-strong px-8 py-4 font-mono text-xs uppercase tracking-widest text-foreground transition-all hover:bg-foreground hover:text-background"
              >
                Explore Capabilities
              </Link>
            </div>
          </div>

          <div className="stda-reveal relative [animation-delay:150ms]">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-border bg-surface">
              <img
                src={heroImg}
                alt="Industrial robotic welding arm in a precision manufacturing cell"
                width={1024}
                height={1280}
                className="size-full object-cover"
              />
              <div className="stda-scanline pointer-events-none absolute inset-x-0 top-0 h-px bg-accent/50" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/15 bg-foreground/45 px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-white backdrop-blur-sm">
                <span>FIG. 01 / Robotic Cell</span>
                <span>Sensotech Design &amp; Automation</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero stats strip */}
        <div className="border-t border-border bg-surface">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border px-6 md:grid-cols-4">
            {[
              ["150+", "Units Deployed"],
              ["16 YR", "In Operation"],
              ["24 / 7", "Support Cycle"],
              ["ISO", "9001 : 2015"],
            ].map(([n, l]) => (
              <div key={l} className="px-6 py-6 first:pl-0">
                <div className="font-mono text-2xl font-bold text-foreground md:text-3xl">
                  {n}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="font-mono text-[10px] uppercase tracking-widest text-primary">
              § 01 / About
            </div>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight">
              System integrators for the factory floor.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="text-lg leading-relaxed text-foreground/80">
              Sensotech Design and Automation (STDA) is a technology-oriented
              company built around a single vision — becoming the leading provider
              of instrumentation and control solutions to the automation industry.
            </p>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Our core activity is system integration. Over the years we've
              specialized in designing and implementing solutions for OEMs and
              end-customers — retrofitting and servicing existing SPMs, and
              manufacturing new SPMs, leak testing machines, conveyors, CNC
              fixtures and complete control systems.
            </p>
            <Link
              to="/about"
              className="mt-10 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-foreground hover:text-primary"
            >
              Read full profile
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-primary">
              § 02 / Catalog
            </div>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight">
              Core Capabilities
            </h2>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              System architecture / Tooling / Integration
            </p>
          </div>
          <div className="hidden text-right md:block">
            <span className="font-mono text-5xl text-border-strong">
              01—{String(capabilities.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 border-l border-t border-border md:grid-cols-3 lg:grid-cols-5">
          {capabilities.map((c, i) => (
            <article
              key={c.title}
              className="group cursor-pointer border-b border-r border-border bg-background p-6 transition-colors hover:bg-foreground"
            >
              <div className="relative mb-6 aspect-square w-full overflow-hidden bg-surface">
                <img
                  src={c.img}
                  alt={c.title}
                  loading="lazy"
                  width={640}
                  height={640}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-2 top-2 bg-background/85 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-foreground group-hover:text-background">
                {c.title}
              </h3>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground group-hover:text-background/60">
                {c.spec}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-foreground py-12 text-background">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-background/60">
            <span className="h-px flex-1 bg-background/20" />
            Industries served
            <span className="h-px flex-1 bg-background/20" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
            {["Aerospace", "Automotive", "Pharma", "Logistics", "Defence", "Energy"].map(
              (n) => (
                <span
                  key={n}
                  className="text-xl font-bold uppercase tracking-tighter text-background/70"
                >
                  {n}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-12 px-6 py-28 md:flex-row md:items-center">
          <div className="max-w-xl">
            <div className="mb-4 font-mono text-[10px] uppercase tracking-widest text-primary">
              § 03 / Engage
            </div>
            <h2 className="mb-6 text-4xl font-extrabold tracking-tight md:text-5xl">
              Scale your production with STDA.
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Consult with our lead engineers to blueprint your automated future —
              from concept and CAD to commissioning and 24/7 support.
            </p>
          </div>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-4 bg-primary px-10 py-7 font-mono text-sm uppercase tracking-widest text-primary-foreground transition-all hover:brightness-110 md:px-12 md:py-8"
          >
            Begin Consultation
            <span className="transition-transform group-hover:translate-x-2" aria-hidden>
              →
            </span>
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
