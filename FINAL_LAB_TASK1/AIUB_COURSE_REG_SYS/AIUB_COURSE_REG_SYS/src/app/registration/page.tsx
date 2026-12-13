
import Link from "next/link";
import { student } from "./data";

export default function RegistrationHome() {
  return (
    <div>
      <h1>Welcome to AIUB Course Registration System</h1>

      <section className="panel">
        <h2>Student Information</h2>

        <p>
          <strong>Name:</strong> {student.name}
        </p>

        <p>
          <strong>Student ID:</strong> {student.id}
        </p>

        <h3>Completed Courses</h3>

        <ul>
          {student.completed.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h2>Registration Rules</h2>

        <ol>
          <li>
            <strong>No Duplicate:</strong> You cannot register
            for the same course twice.
          </li>

          <li>
            <strong>Prerequisite:</strong> You must pass all
            prerequisite courses.
          </li>

          <li>
            <strong>Seat Limit:</strong> A course can have
            maximum 40 students.
          </li>

          <li>
            <strong>Credit Limit:</strong> You cannot register
            for more than 17 credits.
          </li>
        </ol>
      </section>

      <Link
        href="/registration/register"
        className="primary-button"
      >
        Start Registration
      </Link>
    </div>
  );
}
