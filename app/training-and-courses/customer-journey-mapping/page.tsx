import { courses } from "@/lib/courses";
import { CourseDetail } from "@/components/CourseDetail";
import { courseMetadata } from "@/lib/seo";

export const metadata = courseMetadata("customer-journey-mapping");

export default function Page() {
  return <CourseDetail course={courses.find((c) => c.slug === "customer-journey-mapping")!} />;
}
