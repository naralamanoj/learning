import { createFileRoute } from "@tanstack/react-router";
import { coursesDb, enrolledDb } from "@/lib/db";

export const Route = createFileRoute("/api/dashboard")({
  server: {
    handlers: {
      GET: async () => {
        const enrolled = enrolledDb.map((e) => ({
          ...e,
          course: coursesDb.find((c) => c.id === e.courseId)!,
        }));
        const recommended = coursesDb.slice(4, 8);
        return Response.json({ enrolled, recommended });
      },
      // Update progress
      POST: async ({ request }) => {
        const { courseId, progress, lastLesson } = (await request.json()) as {
          courseId: string;
          progress: number;
          lastLesson: string;
        };
        const entry = enrolledDb.find((e) => e.courseId === courseId);
        if (entry) {
          entry.progress = progress;
          entry.lastLesson = lastLesson;
        } else {
          enrolledDb.push({ courseId, progress, lastLesson });
        }
        return Response.json({ ok: true });
      },
    },
  },
});
