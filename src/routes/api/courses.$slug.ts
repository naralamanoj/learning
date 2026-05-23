import { createFileRoute } from "@tanstack/react-router";
import { coursesDb } from "@/lib/db";

export const Route = createFileRoute("/api/courses/$slug")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const course = coursesDb.find((c) => c.slug === params.slug);
        if (!course) {
          return Response.json({ error: "Course not found" }, { status: 404 });
        }
        return Response.json({ course });
      },
    },
  },
});
