import { TrainingCourses } from "@/components/TrainingCourses";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Training & Courses — Studio Manfred",
  description:
    "Open classes, custom-made training and workshops in design leadership, product discovery, customer journey mapping, business design and DesignOps.",
  path: "/training-and-courses",
});

export default function TrainingPage() {
  return <TrainingCourses />;
}
