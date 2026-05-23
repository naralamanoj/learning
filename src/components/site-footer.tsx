import { Sparkles } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40 mt-24">
      <div className="container mx-auto px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary shadow-glow">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-base font-semibold">Lumen.</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            The modern learning platform for engineers, designers, and builders.
          </p>
        </div>
        {[
          { h: "Learn", l: ["Courses", "Paths", "Certifications", "Live classes"] },
          { h: "Teach", l: ["Become an instructor", "Creator tools", "Revenue", "Community"] },
          { h: "Company", l: ["About", "Careers", "Press", "Contact"] },
        ].map((col) => (
          <div key={col.h}>
            <h4 className="text-sm font-semibold mb-3">{col.h}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {col.l.map((i) => <li key={i}><a href="#" className="hover:text-foreground transition-colors">{i}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border/40 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Lumen Learning. Crafted with care.
      </div>
    </footer>
  );
}
