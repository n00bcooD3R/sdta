import { Link } from "@tanstack/react-router";
import logoImg from "@/assets/logo.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
] as const;

export function SiteNav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-3">
          <img src={logoImg} alt="STDA Logo" className="h-10 w-auto object-contain dark:brightness-110" />
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tighter text-foreground leading-none">
              STDA
            </span>
            <span className="text-[8px] font-mono uppercase tracking-wider text-muted-foreground leading-none mt-1 hidden sm:inline">
              Sensotech Design &amp; Automation
            </span>
          </div>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-primary" }}
              className="font-mono text-xs uppercase tracking-widest text-foreground transition-colors hover:text-primary"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-foreground px-5 py-2 font-mono text-[11px] uppercase tracking-widest text-background transition-all hover:bg-primary"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
