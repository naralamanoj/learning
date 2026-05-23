import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { Course } from "@/lib/types";

type Result = { guidance: string; slugs: string[]; courses?: Course[] };

export function AiSearch() {
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!q.trim() || loading) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      // Run AI search and course fetch in parallel
      const [aiRes, coursesRes] = await Promise.all([
        fetch("/api/ai-search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: q }),
        }),
        fetch("/api/courses"),
      ]);
      const aiData = await aiRes.json();
      if (!aiRes.ok) throw new Error(aiData.error || "Search failed");
      const { courses } = await coursesRes.json() as { courses: Course[] };
      const matched = (aiData.slugs as string[])
        .map((s: string) => courses.find((c) => c.slug === s))
        .filter(Boolean) as Course[];
      setResult({ ...aiData, courses: matched });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Search failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-accent/30 bg-gradient-to-br from-card to-card/40 p-5 sm:p-6 shadow-glow">
      <div className="flex items-center gap-2 text-sm text-accent font-medium">
        <Sparkles className="h-4 w-4" /> AI Course Finder
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        Describe what you want to learn — Lumen AI will recommend the right courses.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col sm:flex-row gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="e.g. I want to build LLM apps with RAG and agents"
          className="flex-1 h-12 rounded-xl bg-background border border-border/60 px-4 text-sm focus:outline-none focus:border-accent transition-colors"
        />
        <button
          type="submit"
          disabled={loading || !q.trim()}
          className="h-12 px-5 rounded-xl bg-gradient-primary text-primary-foreground font-medium text-sm shadow-glow hover:opacity-90 disabled:opacity-50 inline-flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {loading ? "Thinking…" : "Ask AI"}
        </button>
      </form>

      {error && <p className="mt-4 text-sm text-destructive">{error}</p>}

      {result && (
        <div className="mt-5 space-y-4">
          <p className="text-sm leading-relaxed">{result.guidance}</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {result.courses?.map((c) => (
              <Link
                key={c.id}
                to="/courses/$slug"
                params={{ slug: c.slug }}
                className="flex gap-3 rounded-xl border border-border/60 bg-background p-3 hover:border-accent transition-colors"
              >
                <img src={c.image} alt="" className="h-14 w-14 rounded-lg object-cover" />
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{c.title}</p>
                  <p className="text-xs text-muted-foreground truncate">{c.category} · {c.level}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
