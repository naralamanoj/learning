import { createFileRoute } from "@tanstack/react-router";
import { coursesDb, categories, stats, learningPlatforms } from "@/lib/db";

export const Route = createFileRoute("/api/courses")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const q = url.searchParams.get("q") ?? "";
        const cat = url.searchParams.get("category") ?? "All";
        const level = url.searchParams.get("level") ?? "All";

        const filtered = coursesDb.filter((c) => {
          if (cat !== "All" && c.category !== cat) return false;
          if (level !== "All" && c.level !== level) return false;
          if (q && !`${c.title} ${c.subtitle} ${c.tags.join(" ")}`.toLowerCase().includes(q.toLowerCase())) return false;
          return true;
        });

        return Response.json({ courses: filtered, categories, stats, learningPlatforms });
      },
    },
  },
});
