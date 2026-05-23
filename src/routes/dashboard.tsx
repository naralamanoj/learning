import { createFileRoute, Link } from "@tanstack/react-router";
import { Play, Trophy, Flame, Calendar, TrendingUp, BookOpen, Sparkles } from "lucide-react";
import { CourseCard } from "@/components/course-card";
import type { Course, EnrolledCourse } from "@/lib/types";

type EnrolledWithCourse = EnrolledCourse & { course: Course };
type LoaderData = { enrolled: EnrolledWithCourse[]; recommended: Course[] };

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Lumen" }] }),
  loader: async (): Promise<LoaderData> => {
    const res = await fetch("/api/dashboard");
    return res.json();
  },
  component: Dashboard,
});

function Dashboard() {
  const { enrolled, recommended } = Route.useLoaderData();

  return (
    <div className="container mx-auto px-4 sm:px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-accent uppercase tracking-wider font-medium">Welcome back</p>
          <h1 className="mt-1 font-display text-4xl font-bold">Hey, Alex 👋</h1>
          <p className="mt-2 text-muted-foreground">You're on a 12-day learning streak. Keep going.</p>
        </div>
        <div className="flex gap-3">
          {[
            { icon: Flame, label: "Streak", value: "12d", color: "text-warning" },
            { icon: Trophy, label: "Certificates", value: "4", color: "text-accent" },
            { icon: TrendingUp, label: "XP this week", value: "1,840", color: "text-success" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border/60 bg-card px-4 py-3 min-w-32">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <s.icon className={`h-3.5 w-3.5 ${s.color}`} /> {s.label}
              </div>
              <div className="mt-1 font-display text-xl font-semibold">{s.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Continue learning */}
      <section className="mt-12">
        <div className="flex items-end justify-between mb-6">
          <h2 className="font-display text-2xl font-bold flex items-center gap-2">
            <Play className="h-5 w-5 text-accent" /> Continue learning
          </h2>
          <Link to="/courses" className="text-sm text-muted-foreground hover:text-foreground">Browse all →</Link>
        </div>
        {enrolled.length === 0 ? (
          <div className="rounded-2xl border border-border/60 bg-card p-10 text-center text-muted-foreground">
            <p>You haven't enrolled in any courses yet.</p>
            <Link to="/courses" className="mt-3 inline-block text-accent hover:underline">Browse courses →</Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-5">
            {enrolled.map(({ course, progress, lastLesson }) => (
              <Link key={course.id} to="/courses/$slug" params={{ slug: course.slug }} className="group rounded-2xl border border-border/60 bg-card overflow-hidden hover:shadow-glow transition-all">
                <div className={`relative aspect-[16/9] bg-gradient-to-br ${course.gradient}`}>
                  <div className="absolute inset-0 grid-bg opacity-30" />
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="h-12 w-12 rounded-full bg-white/95 grid place-items-center group-hover:scale-110 transition-transform">
                      <Play className="h-5 w-5 text-background ml-0.5" />
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-xs text-muted-foreground">Next: {lastLesson}</p>
                  <h3 className="mt-1 font-display font-semibold leading-snug">{course.title}</h3>
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
                      <span>{progress}% complete</span>
                      <span>{course.lessons} lessons</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                      <div className="h-full bg-gradient-primary" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Two columns */}
      <div className="mt-12 grid lg:grid-cols-3 gap-6">
        {/* Calendar / deadlines */}
        <div className="lg:col-span-2 rounded-2xl border border-border/60 bg-card p-6">
          <h3 className="font-display text-lg font-bold flex items-center gap-2">
            <Calendar className="h-5 w-5 text-accent" /> Upcoming
          </h3>
          <ul className="mt-5 divide-y divide-border/60">
            {[
              { d: "Tue, May 27", t: "Live: System Design office hours", w: "with Kenji W." },
              { d: "Thu, May 29", t: "Assignment: Implement Suspense boundary", w: "Advanced React Patterns" },
              { d: "Fri, May 30", t: "Quiz: Backpropagation fundamentals", w: "ML from Scratch" },
              { d: "Mon, Jun 2", t: "Cohort kickoff: LLM Engineering", w: "Live class · 60 min" },
            ].map((e) => (
              <li key={e.t} className="py-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium">{e.t}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{e.w}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{e.d}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* AI assistant */}
        <div className="rounded-2xl border border-border/60 bg-gradient-surface p-6 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 h-40 w-40 bg-gradient-primary opacity-30 blur-3xl rounded-full" />
          <div className="relative">
            <div className="h-10 w-10 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold">AI study assistant</h3>
            <p className="mt-1 text-sm text-muted-foreground">Ask anything about your courses. Get personalized quizzes and explanations.</p>
            <button className="mt-5 w-full rounded-lg bg-card border border-border/60 px-4 py-3 text-left text-sm text-muted-foreground hover:border-accent transition-colors">
              Explain how useTransition differs from useDeferredValue…
            </button>
            <button className="mt-2 w-full rounded-lg bg-card border border-border/60 px-4 py-3 text-left text-sm text-muted-foreground hover:border-accent transition-colors">
              Quiz me on backprop
            </button>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <section className="mt-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-sm text-accent uppercase tracking-wider font-medium flex items-center gap-2">
              <BookOpen className="h-4 w-4" /> Recommended for you
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold">Based on your learning path</h2>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {recommended.map((c) => <CourseCard key={c.id} course={c} />)}
        </div>
      </section>
    </div>
  );
}
