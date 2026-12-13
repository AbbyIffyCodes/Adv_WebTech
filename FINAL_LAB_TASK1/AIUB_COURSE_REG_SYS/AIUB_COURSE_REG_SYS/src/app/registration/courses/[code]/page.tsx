
import { notFound } from "next/navigation";
import Link from "next/link";

import {
  initialCourses,
  student,
  MAX_SEATS,
} from "../../data";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const course = initialCourses.find(
    (c) => c.code.replace(" ", "-") === code
  );

  if (!course) {
    notFound();
  }

  const eligible = course.prereq.every((p) =>
    student.completed.includes(p)
  );

  const missingPrereq = course.prereq.find(
    (p) => !student.completed.includes(p)
  );

  return (
    <div>
      <h1>Course Details</h1>

      <section className="panel">
        <h2>{course.name}</h2>

        <p>
          <strong>Course Code:</strong> {course.code}
        </p>

        <p>
          <strong>Credits:</strong> {course.credits}
        </p>

        <p>
          <strong>Prerequisite:</strong>{" "}
          {course.prereq.length > 0
            ? course.prereq.join(", ")
            : "None"}
        </p>

        <p>
          <strong>Enrolled:</strong>{" "}
          {course.enrolled} / {MAX_SEATS}
        </p>

        <p>
          <strong>Seat Status:</strong>{" "}
          {course.enrolled === MAX_SEATS
            ? "FULL"
            : "Available"}
        </p>

        {eligible ? (
          <p className="success-message">
            Eligible: You have completed all prerequisites.
          </p>
        ) : (
          <p className="error-message">
            Not eligible: missing {missingPrereq}
          </p>
        )}
      </section>

      <Link
        href="/registration/courses"
        className="secondary-button"
      >
        Back to Courses
      </Link>
    </div>
  );
}
