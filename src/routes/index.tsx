import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Play, Sparkles, Zap, Trophy, Users, BookOpen, Brain } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/course-card";
import type { Course } from "@/lib/types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lumen — Learn anything. Build everything." },
      { name: "description", content: "Modern learning platform with hands-on courses, live classes, and AI-powered learning paths. Join 120K+ learners." },
      { property: "og:title", content: "Lumen — Learn anything. Build everything." },
    ],
  }),
  loader: async () => {
    const res = await fetch("/api/courses");
    const data = await res.json() as { courses: Course[]; stats: Record<string, string | number> };
    return { trending: data.courses.slice(0, 4), stats: data.stats };
  },
  component: Index,
});

function Index() {
  const { trending, stats } = Route.useLoaderData();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="container mx-auto px-4 sm:px-6 pt-16 pb-24 lg:pt-24 lg:pb-32 grid lg:grid-cols-2 gap-12 items-center relative">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span className="text-muted-foreground">New: AI study assistant — beta</span>
            </div>
            <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              Learn anything.<br />
              <span className="text-gradient">Build everything.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              Hands-on courses from staff engineers, designers and founders.
              Live classes, AI study paths, and certificates that actually mean something.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-glow h-12 px-6">
                <Link to="/courses">Browse courses <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-6 border-border/60">
                <Link to="/dashboard"><Play className="mr-2 h-4 w-4" /> View dashboard</Link>
              </Button>
            </div>
            <dl className="mt-12 grid grid-cols-4 gap-4 max-w-lg">
              {[
                { v: stats.learners, l: "Learners" },
                { v: stats.instructors, l: "Instructors" },
                { v: stats.courses, l: "Courses" },
                { v: stats.countries, l: "Countries" },
              ].map((s) => (
                <div key={s.l}>
                  <dt className="font-display text-2xl font-semibold">{s.v}</dt>
                  <dd className="text-xs text-muted-foreground mt-1">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <div className="absolute -inset-8 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
            <img
              src={heroImg}
              alt="Layered learning concepts forming a knowledge constellation"
              width={1600}
              height={1200}
              className="relative rounded-3xl border border-border/60 shadow-glow"
            />
            <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 max-w-xs shadow-card">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-primary grid place-items-center">
                  <Brain className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium">AI path generated</p>
                  <p className="text-xs text-muted-foreground">12 lessons · 4 weeks</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm text-accent font-medium uppercase tracking-wider">Why Lumen</p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">A learning platform that adapts to you.</h2>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            { icon: Brain, title: "AI study assistant", desc: "Personalized paths, instant answers, and quizzes generated from your goals." },
            { icon: Zap, title: "Live & on-demand", desc: "Mix self-paced lessons with live cohorts and office hours from instructors." },
            { icon: Trophy, title: "Real certifications", desc: "Project-based credentials companies trust — verified on-chain." },
            { icon: Users, title: "Community first", desc: "Discussion forums, peer reviews, and study groups built into every course." },
            { icon: BookOpen, title: "Learn by building", desc: "Every course ends with a portfolio project you can ship." },
            { icon: Sparkles, title: "Instructor toolkit", desc: "World-class authoring, analytics, and revenue tools for creators." },
          ].map((f) => (
            <div key={f.title} className="group rounded-2xl border border-border/60 bg-card p-6 hover:bg-surface-elevated transition-colors">
              <div className="h-11 w-11 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
                <f.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TRENDING COURSES */}
      <section className="container mx-auto px-4 sm:px-6 py-20">
        <div className="flex items-end justify-between mb-10 gap-4 flex-wrap">
          <div>
            <p className="text-sm text-accent font-medium uppercase tracking-wider">Trending</p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold">Courses learners love this week.</h2>
          </div>
          <Link to="/courses" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
            All courses <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {trending.map((c) => <CourseCard key={c.id} course={c} />)}
        </div>
      </section>

      {/* CTA */}
      <section id="pricing" className="container mx-auto px-4 sm:px-6 py-20">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-surface p-10 lg:p-16 text-center">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[80%] bg-gradient-primary opacity-30 blur-3xl rounded-full" />
          <div className="relative">
            <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-2xl mx-auto">
              Start learning today.<br />
              <span className="text-gradient">Your future is one lesson away.</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
              7-day free trial. Unlimited courses, live classes, and AI tools. Cancel anytime.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <Button size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-glow h-12 px-6">
                Start free trial
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-6 border-border/60">
                Talk to sales
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
