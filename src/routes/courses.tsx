import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { CourseCard } from "@/components/course-card";
import { Input } from "@/components/ui/input";
import { AiSearch } from "@/components/ai-search";
import type { Course } from "@/lib/types";

type LoaderData = {
  courses: Course[];
  categories: string[];
  learningPlatforms: { name: string; url: string }[];
};

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses — Lumen" },
      { name: "description", content: "Browse 8,500+ hands-on courses across development, AI, design, business, and more." },
    ],
  }),
  loader: async (): Promise<LoaderData> => {
    const res = await fetch("/api/courses");
    return res.json();
  },
  component: CoursesPage,
});

function CoursesPage() {
  const { courses, categories, learningPlatforms } = Route.useLoaderData();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [level, setLevel] = useState("All");

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      if (cat !== "All" && c.category !== cat) return false;
      if (level !== "All" && c.level !== level) return false;
      if (q && !`${c.title} ${c.subtitle} ${c.tags.join(" ")}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [courses, q, cat, level]);

  return (
    <div className="container mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-sm text-accent font-medium uppercase tracking-wider">Catalog</p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold">Find your next skill.</h1>
        <p className="mt-3 text-muted-foreground">
          {filtered.length} courses · curated by world-class instructors.
        </p>
      </div>

      <div className="mt-8">
        <AiSearch />
      </div>

      {/* Filters */}
      <div className="mt-10 flex flex-col gap-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search courses, topics, instructors…"
            className="h-12 pl-11 bg-card border-border/60"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3.5 py-1.5 rounded-full text-sm border transition-colors ${
                cat === c
                  ? "bg-gradient-primary text-primary-foreground border-transparent shadow-glow"
                  : "border-border/60 text-muted-foreground hover:text-foreground hover:bg-card"
              }`}
            >
              {c}
            </button>
          ))}
          <div className="ml-auto flex gap-2">
            {["All", "Beginner", "Intermediate", "Advanced"].map((l) => (
              <button
                key={l}
                onClick={() => setLevel(l)}
                className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${
                  level === l
                    ? "border-accent text-accent"
                    : "border-border/60 text-muted-foreground hover:text-foreground"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((c) => <CourseCard key={c.id} course={c} />)}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-24 text-muted-foreground">
          No courses match your filters.
        </div>
      )}

      <div className="mt-16 pt-10 border-t border-border/60">
        <h2 className="font-display text-2xl font-bold">Also explore</h2>
        <p className="text-sm text-muted-foreground mt-1">Top learning platforms to continue your journey.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {learningPlatforms.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-full text-sm border border-border/60 hover:border-accent hover:text-accent transition-colors bg-card inline-flex items-center gap-1.5"
            >
              {p.name} <span className="text-xs opacity-60">↗</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
