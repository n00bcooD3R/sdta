import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import capCnc from "@/assets/cap-cnc.jpg";
import capPickPlace from "@/assets/cap-pickplace.jpg";
import capPlc from "@/assets/cap-plc.jpg";
import capConveyor from "@/assets/cap-conveyor.jpg";
import capVision from "@/assets/cap-vision.jpg";
import capPress from "@/assets/cap-press.jpg";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Sensotech Design & Automation (STDA)" },
      {
        name: "description",
        content:
          "Selected SPMs, control panels, leak testing rigs and automation projects delivered by STDA.",
      },
      { property: "og:title", content: "STDA Projects" },
      {
        property: "og:description",
        content:
          "Selected industrial automation deliveries across automotive, pharma and aerospace.",
      },
      { property: "og:image", content: capPickPlace },
    ],
  }),
  component: ProjectsPage,
});

const projects = [
  { client: "Tier-1 Automotive OEM", title: "Robotic pick-and-place assembly cell", year: "2024", sector: "Automotive", img: capPickPlace },
  { client: "Precision Components Ltd.", title: "Multi-spindle CNC fixture upgrade", year: "2024", sector: "Machining", img: capCnc },
  { client: "Confidential Pharma", title: "PLC control panel & SCADA retrofit", year: "2023", sector: "Pharma", img: capPlc },
  { client: "Logistics Major", title: "Modular conveyor network — 240 m", year: "2023", sector: "Logistics", img: capConveyor },
  { client: "Bearings Manufacturer", title: "In-line vision gauging station", year: "2022", sector: "Metrology", img: capVision },
  { client: "Heavy Engineering", title: "500-ton hydraulic press automation", year: "2022", sector: "Forming", img: capPress },
];

function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <SiteNav />

      {/* Glows */}
      <div className="pointer-events-none absolute -left-24 top-24 -z-10 size-[350px] rounded-full bg-primary/10 blur-[100px] transition-all dark:bg-primary/5" />
      <div className="pointer-events-none absolute right-12 bottom-12 -z-10 size-[400px] rounded-full bg-accent/8 blur-[120px] transition-all dark:bg-accent/5" />

      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold">
            § Projects / Selected work
          </div>
          <h1 className="mt-4 max-w-3xl text-5xl font-extrabold leading-[0.95] tracking-tight md:text-7xl">
            Engineered, installed, running.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          {projects.map((p, i) => (
            <article key={p.title} className="group">
              <div className="relative aspect-[4/3] overflow-hidden border border-border bg-surface">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 bg-background/85 px-2 py-1 font-mono text-[10px] uppercase tracking-widest">
                  Case {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-6 flex items-baseline justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                <span>{p.sector}</span>
                <span>{p.year}</span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight">{p.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{p.client}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 md:flex-row md:items-center">
          <h2 className="max-w-xl text-3xl font-extrabold tracking-tight md:text-4xl">
            Your project, engineered to spec.
          </h2>
          <Link
            to="/contact"
            className="bg-primary px-10 py-5 font-mono text-xs uppercase tracking-widest text-primary-foreground transition-all hover:bg-accent hover:text-accent-foreground"
          >
            Discuss a project →
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
