import logoImg from "@/assets/logo.png";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-8 border-b border-border/60 pb-12 md:flex-row md:items-start">
          <div className="flex flex-col items-center gap-3 md:items-start">
            <div className="flex items-center gap-2.5">
              <img src={logoImg} alt="STDA Logo" className="h-8 w-auto object-contain dark:brightness-110" />
              <span className="text-lg font-bold tracking-tighter text-foreground">STDA</span>
            </div>
            <p className="mt-2 text-center text-xs text-muted-foreground md:text-left max-w-xs leading-relaxed">
              Sensotech Design and Automation — leading provider of instrumentation, control, and bespoke SPMs for precision automation.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <div className="flex flex-col gap-3">
              <span className="font-bold text-foreground">Resources</span>
              <a href="#" className="transition-colors hover:text-primary">Privacy Policy</a>
              <a href="#" className="transition-colors hover:text-primary">ISO Certifications</a>
              <a href="#" className="transition-colors hover:text-primary">Careers</a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-bold text-foreground">Contact</span>
              <a href="mailto:solutions@stda.in" className="transition-colors hover:text-primary">solutions@stda.in</a>
              <a href="tel:+918884676895" className="transition-colors hover:text-primary">+91 88846 76895</a>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-6 md:flex-row font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          <div>
            © {new Date().getFullYear()} Sensotech Design and Automation. All rights reserved.
          </div>
          <div>
            Bengaluru, India
          </div>
        </div>
      </div>
    </footer>
  );
}
