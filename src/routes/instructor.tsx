import { createFileRoute } from "@tanstack/react-router";
import { DollarSign, Users, Star, TrendingUp, Plus, Video, MessageSquare } from "lucide-react";
import { coursesDb as courses } from "@/lib/db";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/instructor")({
  head: () => ({ meta: [{ title: "Instructor — Lumen" }] }),
  component: Instructor,
});

function Instructor() {
  const myCourses = courses.slice(0, 4);

  return (
    <div className="container mx-auto px-4 sm:px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-accent uppercase tracking-wider font-medium">Instructor studio</p>
          <h1 className="mt-1 font-display text-4xl font-bold">Welcome back, Maya.</h1>
          <p className="mt-2 text-muted-foreground">Your students learned 4,210 lessons this week.</p>
        </div>
        <Button className="bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-glow h-11">
          <Plus className="h-4 w-4 mr-1.5" /> New course
        </Button>
      </div>

      {/* KPIs */}
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: DollarSign, label: "Revenue (30d)", value: "$48,210", change: "+18%" },
          { icon: Users, label: "Active students", value: "12,486", change: "+412" },
          { icon: Star, label: "Avg rating", value: "4.86", change: "+0.04" },
          { icon: TrendingUp, label: "Completion", value: "74%", change: "+3%" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-border/60 bg-card p-5">
            <div className="flex items-center justify-between">
              <div className="h-9 w-9 rounded-lg bg-gradient-primary grid place-items-center shadow-glow">
                <s.icon className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-xs text-success font-medium">{s.change}</span>
            </div>
            <div className="mt-4">
              <div className="font-display text-2xl font-bold">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue chart (static SVG) */}
      <div className="mt-8 rounded-2xl border border-border/60 bg-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-lg font-bold">Revenue trend</h3>
            <p className="text-xs text-muted-foreground mt-1">Last 12 weeks</p>
          </div>
          <div className="flex gap-2 text-xs">
            {["1W", "1M", "3M", "1Y"].map((p, i) => (
              <button key={p} className={`px-3 py-1.5 rounded-md ${i === 2 ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}>{p}</button>
            ))}
          </div>
        </div>
        <div className="mt-6">
          <svg viewBox="0 0 800 220" className="w-full h-48">
            <defs>
              <linearGradient id="rev" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.72 0.20 290)" stopOpacity="0.5" />
                <stop offset="100%" stopColor="oklch(0.72 0.20 290)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0, 1, 2, 3].map((i) => (
              <line key={i} x1="0" x2="800" y1={40 + i * 50} y2={40 + i * 50} stroke="oklch(0.30 0.04 275)" strokeDasharray="3 6" />
            ))}
            <path d="M0,180 L70,160 L140,170 L210,130 L280,140 L350,100 L420,110 L490,80 L560,90 L630,55 L700,70 L800,30 L800,220 L0,220 Z" fill="url(#rev)" />
            <path d="M0,180 L70,160 L140,170 L210,130 L280,140 L350,100 L420,110 L490,80 L560,90 L630,55 L700,70 L800,30" fill="none" stroke="oklch(0.72 0.20 290)" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* Courses + actions */}
      <div className="mt-8 grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-border/60 bg-card overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-border/60">
            <h3 className="font-display text-lg font-bold">Your courses</h3>
            <button className="text-xs text-muted-foreground hover:text-foreground">Manage all</button>
          </div>
          <div className="divide-y divide-border/60">
            {myCourses.map((c) => (
              <div key={c.id} className="p-5 flex items-center gap-4">
                <div className={`h-14 w-20 rounded-lg bg-gradient-to-br ${c.gradient} shrink-0`} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{c.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {c.students.toLocaleString()} students · {c.rating} ★ · ${c.price}
                  </p>
                </div>
                <div className="hidden md:block w-32">
                  <div className="text-xs text-muted-foreground mb-1">Completion</div>
                  <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                    <div className="h-full bg-gradient-primary" style={{ width: `${50 + Number(c.id) * 8}%` }} />
                  </div>
                </div>
                <button className="text-xs text-accent hover:underline">Edit</button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border/60 bg-card p-5">
            <h3 className="font-display text-base font-bold flex items-center gap-2">
              <Video className="h-4 w-4 text-accent" /> Live class
            </h3>
            <p className="text-xs text-muted-foreground mt-1">Tue, May 27 · 6:00 PM</p>
            <p className="mt-3 text-sm">System Design office hours</p>
            <Button variant="outline" className="w-full mt-4 border-border/60">Start session</Button>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card p-5">
            <h3 className="font-display text-base font-bold flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-accent" /> Pending reviews
            </h3>
            <ul className="mt-3 space-y-3 text-sm">
              <li className="flex justify-between"><span className="text-muted-foreground truncate">"Outstanding course…"</span><span className="text-warning">5★</span></li>
              <li className="flex justify-between"><span className="text-muted-foreground truncate">"Could use more…"</span><span className="text-warning">4★</span></li>
              <li className="flex justify-between"><span className="text-muted-foreground truncate">"Best React content…"</span><span className="text-warning">5★</span></li>
            </ul>
            <button className="mt-4 w-full text-xs text-accent hover:underline">Moderate all</button>
          </div>
        </div>
      </div>
    </div>
  );
}
