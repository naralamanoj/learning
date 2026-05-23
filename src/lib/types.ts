export type PlatformRef = { name: string; url: string };

export type Course = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  price: number;
  rating: number;
  students: number;
  hours: number;
  lessons: number;
  instructor: { name: string; title: string; initials: string };
  tags: string[];
  gradient: string;
  image: string;
  youtubeId: string;
  references: PlatformRef[];
  description: string;
  outcomes: string[];
  modules: {
    title: string;
    lessons: { title: string; duration: string; youtubeId?: string }[];
  }[];
};

export type EnrolledCourse = {
  courseId: string;
  progress: number;
  lastLesson: string;
};
