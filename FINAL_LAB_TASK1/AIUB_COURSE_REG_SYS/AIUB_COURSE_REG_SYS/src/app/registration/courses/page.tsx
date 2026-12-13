
import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <div>
      <h1>Offered Courses</h1>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Course Code</th>
              <th>Course Name</th>
              <th>Credits</th>
              <th>Prerequisite</th>
              <th>Seats</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {initialCourses.map((course) => (
              <tr key={course.code}>
                <td>
                  <Link
                    href={`/registration/courses/${course.code.replace(" ", "-")}`}
                  >
                    {course.code}
                  </Link>
                </td>

                <td>{course.name}</td>

                <td>{course.credits}</td>

                <td>
                  {course.prereq.length > 0
                    ? course.prereq.join(", ")
                    : "None"}
                </td>

                <td>
                  {course.enrolled} / {MAX_SEATS}
                </td>

                <td>
                  {course.enrolled === MAX_SEATS ? (
                    <span className="full">FULL</span>
                  ) : (
                    <span className="available">
                      {MAX_SEATS - course.enrolled} seats left
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
