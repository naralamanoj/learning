import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Star, Clock, Users, Play, Check, ChevronDown, Award, Globe, Download, ExternalLink } from "lucide-react";
import type { Course } from "@/lib/types";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/courses/$slug")({
  loader: async ({ params }): Promise<{ course: Course }> => {
    const res = await fetch(`/api/courses/${params.slug}`);
    if (!res.ok) throw notFound();
    return res.json();
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.course.title} — Lumen` },
          { name: "description", content: loaderData.course.subtitle },
          { property: "og:title", content: loaderData.course.title },
          { property: "og:description", content: loaderData.course.subtitle },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="container mx-auto px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-bold">Course not found</h1>
      <Link to="/courses" className="mt-4 inline-block text-accent">Browse all courses</Link>
    </div>
  ),
  component: CourseDetail,
});

/** Clickable YouTube thumbnail — opens the video on YouTube in a new tab */
function YoutubeThumbnail({ videoId, title }: { videoId: string; title: string }) {
  const thumb = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  const url = `https://www.youtube.com/watch?v=${videoId}`;
  return (
    <button
      type="button"
      onClick={() => window.open(url, "_blank", "noopener,noreferrer")}
      className="group relative block w-full aspect-video bg-black overflow-hidden cursor-pointer"
      aria-label={`Watch ${title} on YouTube`}
    >
      <img
        src={thumb}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover opacity-90 group-hover:opacity-70 transition-opacity"
      />
      {/* Play button overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-16 w-16 rounded-full bg-red-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
          <Play className="h-7 w-7 text-white ml-1" fill="white" />
        </div>
      </div>
      <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5 rounded flex items-center gap-1">
        <ExternalLink className="h-3 w-3" /> Watch on YouTube
      </div>
    </button>
  );
}

function CourseDetail() {
  const { course } = Route.useLoaderData();
  const [enrolling, setEnrolling] = useState(false);
  const [enrolled, setEnrolled] = useState(false);

  async function handleEnroll() {
    setEnrolling(true);
    try {
      const res = await fetch("/api/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId: course.id }),
      });
      if (res.ok) setEnrolled(true);
    } finally {
      setEnrolling(false);
    }
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className={`absolute inset-0 bg-gradient-to-br ${course.gradient} opacity-20`} />
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container mx-auto px-4 sm:px-6 py-12 lg:py-16 grid lg:grid-cols-3 gap-10 relative">
          <div className="lg:col-span-2">
            <Link to="/courses" className="text-sm text-muted-foreground hover:text-foreground">
              ← All courses
            </Link>
            <div className="mt-4 flex items-center gap-2 text-xs">
              <span className="px-2 py-1 rounded-full bg-secondary">{course.category}</span>
              <span className="px-2 py-1 rounded-full bg-secondary">{course.level}</span>
            </div>
            <h1 className="mt-4 font-display text-4xl lg:text-5xl font-bold leading-tight">{course.title}</h1>
            <p className="mt-4 text-lg text-muted-foreground">{course.subtitle}</p>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <strong className="text-foreground">{course.rating}</strong>
                <span>· {course.students.toLocaleString()} learners</span>
              </span>
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{course.hours} hours</span>
              <span className="flex items-center gap-1.5"><Globe className="h-4 w-4" />English · 12 subtitles</span>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div className="h-11 w-11 rounded-full bg-gradient-primary grid place-items-center font-semibold text-primary-foreground">
                {course.instructor.initials}
              </div>
              <div>
                <p className="text-sm font-medium">{course.instructor.name}</p>
                <p className="text-xs text-muted-foreground">{course.instructor.title}</p>
              </div>
            </div>
          </div>

          {/* Buy card */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border/60 bg-card overflow-hidden shadow-card">
              {/* YouTube thumbnail — click to watch on YouTube */}
              <YoutubeThumbnail videoId={course.youtubeId} title={course.title} />

              <div className="p-6">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-3xl font-bold">${course.price}</span>
                  <span className="text-sm text-muted-foreground line-through">${course.price + 60}</span>
                </div>
                <Button
                  className="w-full mt-5 h-12 bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-glow"
                  onClick={handleEnroll}
                  disabled={enrolling || enrolled}
                >
                  {enrolled ? "✓ Enrolled" : enrolling ? "Enrolling…" : "Enroll now"}
                </Button>
                <Button variant="outline" className="w-full mt-2 h-12 border-border/60">
                  Add to wishlist
                </Button>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-accent" />{course.hours} hours of video</li>
                  <li className="flex items-center gap-2"><Download className="h-4 w-4 text-accent" />Downloadable resources</li>
                  <li className="flex items-center gap-2"><Users className="h-4 w-4 text-accent" />Community access</li>
                  <li className="flex items-center gap-2"><Award className="h-4 w-4 text-accent" />Certificate on completion</li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 sm:px-6 py-12 lg:py-16 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-12">
          {/* Outcomes */}
          <div>
            <h2 className="font-display text-2xl font-bold">What you'll learn</h2>
            <ul className="mt-5 grid sm:grid-cols-2 gap-3">
              {course.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-sm">
                  <Check className="h-5 w-5 text-success shrink-0 mt-0.5" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Curriculum */}
          <div>
            <h2 className="font-display text-2xl font-bold">Curriculum</h2>
            <p className="text-sm text-muted-foreground mt-1">{course.modules.length} modules · {course.lessons} lessons</p>
            <div className="mt-6 space-y-3">
              {course.modules.map((m, i) => (
                <details key={m.title} open={i === 0} className="group rounded-xl border border-border/60 bg-card">
                  <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                    <span className="font-medium">{m.title}</span>
                    <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="border-t border-border/60 divide-y divide-border/60">
                    {m.lessons.map((l) => (
                      <li key={l.title} className="flex items-center justify-between px-5 py-3 text-sm">
                        {l.youtubeId ? (
                          <button
                            type="button"
                            onClick={() => window.open(`https://www.youtube.com/watch?v=${l.youtubeId}`, "_blank", "noopener,noreferrer")}
                            className="flex items-center gap-3 text-muted-foreground hover:text-red-500 transition-colors"
                          >
                            <Play className="h-3.5 w-3.5 fill-current" />
                            {l.title}
                            <span className="text-[10px] uppercase tracking-wider text-red-500/80 flex items-center gap-0.5">
                              <ExternalLink className="h-2.5 w-2.5" /> YouTube
                            </span>
                          </button>
                        ) : (
                          <span className="flex items-center gap-3 text-muted-foreground">
                            <Play className="h-3.5 w-3.5" /> {l.title}
                          </span>
                        )}
                        <span className="text-xs text-muted-foreground">{l.duration}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>

          {/* About */}
          <div>
            <h2 className="font-display text-2xl font-bold">About this course</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{course.description}</p>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <h3 className="font-semibold">Topics</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {course.tags.map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-full text-xs bg-secondary text-secondary-foreground">{t}</span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <h3 className="font-semibold">Continue learning</h3>
            <p className="mt-1 text-xs text-muted-foreground">Curated references on top platforms.</p>
            <ul className="mt-4 space-y-2">
              {course.references.map((r) => (
                <li key={r.url}>
                  <button
                    type="button"
                    onClick={() => window.open(r.url, "_blank", "noopener,noreferrer")}
                    className="w-full flex items-center justify-between gap-2 rounded-lg border border-border/60 px-3 py-2 text-sm hover:border-accent hover:text-accent transition-colors text-left"
                  >
                    <span className="truncate">{r.name}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}
