import { createFileRoute } from "@tanstack/react-router";
import { coursesDb, enrolledDb } from "@/lib/db";

export const Route = createFileRoute("/api/enroll")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { courseId } = (await request.json()) as { courseId: string };
        const course = coursesDb.find((c) => c.id === courseId);
        if (!course) {
          return Response.json({ error: "Course not found" }, { status: 404 });
        }
        const already = enrolledDb.find((e) => e.courseId === courseId);
        if (!already) {
          enrolledDb.push({ courseId, progress: 0, lastLesson: course.modules[0]?.lessons[0]?.title ?? "" });
          course.students += 1;
        }
        return Response.json({ ok: true, enrolled: true });
      },
    },
  },
});
