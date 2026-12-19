import { courses } from "@/lib/courses";
import { CourseDetail } from "@/components/CourseDetail";
import { courseMetadata } from "@/lib/seo";

export const metadata = courseMetadata("cx-management");

export default function Page() {
  return <CourseDetail course={courses.find((c) => c.slug === "cx-management")!} />;
}
