import { createFileRoute } from "@tanstack/react-router";
import { coursesDb as courses } from "@/lib/db";

export const Route = createFileRoute("/api/ai-search")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const { query } = (await request.json()) as { query?: string };
          if (!query || query.trim().length < 2) {
            return Response.json({ error: "Query too short" }, { status: 400 });
          }

          const apiKey = process.env.OPENAI_API_KEY;
          if (!apiKey) {
            return Response.json({ error: "AI key not configured" }, { status: 500 });
          }

          const catalog = courses.map((c) => ({
            slug: c.slug,
            title: c.title,
            subtitle: c.subtitle,
            category: c.category,
            level: c.level,
            tags: c.tags,
          }));

          const sys = `You are Lumen's course-discovery assistant. Given a learner's natural-language query and a catalog of courses (JSON), pick the most relevant courses (max 5) and provide 1-2 sentence guidance. Always use the recommend_courses tool. Only choose slugs that exist in the catalog.`;

          const userMsg = `Query: ${query}\n\nCatalog:\n${JSON.stringify(catalog)}`;

          const resp = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "gpt-4o-mini",
              messages: [
                { role: "system", content: sys },
                { role: "user", content: userMsg },
              ],
              tools: [
                {
                  type: "function",
                  function: {
                    name: "recommend_courses",
                    description: "Return ranked course recommendations",
                    parameters: {
                      type: "object",
                      properties: {
                        guidance: { type: "string", description: "Short 1-2 sentence guidance for the learner" },
                        slugs: {
                          type: "array",
                          items: { type: "string" },
                          description: "Course slugs from the catalog, ordered by relevance",
                        },
                      },
                      required: ["guidance", "slugs"],
                      additionalProperties: false,
                    },
                  },
                },
              ],
              tool_choice: { type: "function", function: { name: "recommend_courses" } },
            }),
          });

          if (resp.status === 429) {
            return Response.json({ error: "Rate limited. Try again shortly." }, { status: 429 });
          }
          if (resp.status === 402) {
            return Response.json({ error: "AI credits exhausted." }, { status: 402 });
          }
          if (!resp.ok) {
            const t = await resp.text();
            console.error("AI gateway error", resp.status, t);
            return Response.json({ error: "AI gateway error" }, { status: 500 });
          }

          const data = await resp.json();
          const call = data.choices?.[0]?.message?.tool_calls?.[0];
          const args = call?.function?.arguments ? JSON.parse(call.function.arguments) : null;
          if (!args) {
            return Response.json({ error: "No recommendation" }, { status: 500 });
          }

          const validSlugs: string[] = (args.slugs || []).filter((s: string) =>
            courses.some((c) => c.slug === s),
          );

          return Response.json({
            guidance: args.guidance as string,
            slugs: validSlugs,
          });
        } catch (e) {
          console.error(e);
          return Response.json({ error: "Unexpected error" }, { status: 500 });
        }
      },
    },
  },
});
