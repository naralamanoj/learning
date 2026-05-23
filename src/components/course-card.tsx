import { Link } from "@tanstack/react-router";
import { Star, Clock, Users, Play } from "lucide-react";
import type { Course } from "@/lib/types";

export function CourseCard({ course }: { course: Course }) {
  const thumbUrl = `https://img.youtube.com/vi/${course.youtubeId}/mqdefault.jpg`;
  const youtubeUrl = `https://www.youtube.com/watch?v=${course.youtubeId}`;

  return (
    <div className="group flex flex-col rounded-2xl border border-border/60 bg-card overflow-hidden shadow-card hover:shadow-glow hover:-translate-y-1 transition-all duration-300">
      {/* Thumbnail — clicking the play button opens YouTube, rest of card goes to course detail */}
      <div className="relative aspect-[16/10] overflow-hidden bg-black">
        <img
          src={thumbUrl}
          alt={course.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-90 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500"
        />
        <div className={`absolute inset-0 bg-gradient-to-br ${course.gradient} opacity-40 group-hover:opacity-20 transition-opacity`} />
        <div className="absolute inset-0 grid-bg opacity-20" />

        {/* Play button — opens YouTube directly */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            window.open(youtubeUrl, "_blank", "noopener,noreferrer");
          }}
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10"
          aria-label={`Watch ${course.title} preview on YouTube`}
        >
          <div className="h-12 w-12 rounded-full bg-red-600 flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
            <Play className="h-5 w-5 text-white ml-0.5" fill="white" />
          </div>
        </button>

        {/* Category badge */}
        <div className="absolute inset-0 flex items-end p-4 pointer-events-none">
          <span className="text-xs font-medium uppercase tracking-wider text-white px-2.5 py-1 rounded-full bg-black/50 backdrop-blur">
            {course.category}
          </span>
        </div>
      </div>

      {/* Card body — clicking goes to course detail */}
      <Link
        to="/courses/$slug"
        params={{ slug: course.slug }}
        className="flex flex-col flex-1 p-5"
      >
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
          <span className="px-2 py-0.5 rounded bg-secondary">{course.level}</span>
          <span>·</span>
          <span>{course.instructor.name}</span>
        </div>
        <h3 className="font-display text-lg font-semibold leading-snug group-hover:text-gradient transition-colors">
          {course.title}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{course.subtitle}</p>
        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-warning text-warning" />{course.rating}</span>
          <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{(course.students / 1000).toFixed(1)}k</span>
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{course.hours}h</span>
        </div>
        <div className="mt-4 pt-4 border-t border-border/60 flex items-center justify-between">
          <span className="font-display text-xl font-semibold">${course.price}</span>
          <span className="text-xs text-muted-foreground">{course.lessons} lessons</span>
        </div>
      </Link>
    </div>
  );
}
