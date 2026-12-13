
"use client";

import { useState } from "react";

import {
  student,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  type Course,
} from "../data";

type Message = {
  text: string;
  type: "success" | "error";
};

// Component 1: Course Row
function CourseRow({
  course,
  onTake,
}: {
  course: Course;
  onTake: (code: string) => void;
}) {
  return (
    <tr>
      <td>{course.code}</td>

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

      <td>
        <button
          className="take-button"
          onClick={() => onTake(course.code)}
        >
          Take
        </button>
      </td>
    </tr>
  );
}

// Component 2: Registered Courses List
function RegisteredList({
  courses,
  onDrop,
}: {
  courses: Course[];
  onDrop: (code: string) => void;
}) {
  const totalCredits = courses.reduce(
    (sum, course) => sum + course.credits,
    0
  );

  return (
    <section className="panel">
      <h2>Registered Courses</h2>

      {courses.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        <ul className="registered-list">
          {courses.map((course) => (
            <li key={course.code}>
              <span>
                {course.code} - {course.name} (
                {course.credits} credits)
              </span>

              <button
                className="drop-button"
                onClick={() => onDrop(course.code)}
              >
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}

      <h3>
        Total credits: {totalCredits} / {MAX_CREDITS}
      </h3>
    </section>
  );
}

// Main Registration Page
export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(
    initialCourses
  );

  const [registered, setRegistered] = useState<Course[]>([]);

  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce(
    (sum, course) => sum + course.credits,
    0
  );

  // TAKE COURSE
  function handleTake(code: string) {
    const course = courses.find(
      (c) => c.code === code
    );

    if (!course) return;

    // Rule 1: Duplicate check
    const alreadyRegistered = registered.some(
      (c) => c.code === code
    );

    if (alreadyRegistered) {
      setMessage({
        text: `You have already taken ${course.name}.`,
        type: "error",
      });
      return;
    }

    // Rule 2: Prerequisite check
    const missingPrereq = course.prereq.find(
      (p) => !student.completed.includes(p)
    );

    if (missingPrereq) {
      setMessage({
        text: `Cannot take ${course.name}. Prerequisite not completed: ${missingPrereq}.`,
        type: "error",
      });
      return;
    }

    // Rule 3: Seat limit check
    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${course.code} is FULL (40/40).`,
        type: "error",
      });
      return;
    }

    // Rule 4: Credit limit check
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.name}. Credit limit is 17 (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    // All checks passed
    setRegistered((prev) => [...prev, course]);

    // Increase enrolled seats
    setCourses((prev) =>
      prev.map((c) =>
        c.code === code
          ? { ...c, enrolled: c.enrolled + 1 }
          : c
      )
    );

    setMessage({
      text: `${course.name} registered successfully.`,
      type: "success",
    });
  }

  // DROP COURSE
  function handleDrop(code: string) {
    const course = registered.find(
      (c) => c.code === code
    );

    if (!course) return;

    // Remove course from registered list
    setRegistered((prev) =>
      prev.filter((c) => c.code !== code)
    );

    // Return the seat
    setCourses((prev) =>
      prev.map((c) =>
        c.code === code
          ? { ...c, enrolled: c.enrolled - 1 }
          : c
      )
    );

    setMessage({
      text: `${course.name} dropped successfully.`,
      type: "success",
    });
  }

  return (
    <div>
      <h1>Course Registration</h1>

      <section className="panel">
        <h2>Student Information</h2>

        <p>
          <strong>Name:</strong> {student.name}
        </p>

        <p>
          <strong>ID:</strong> {student.id}
        </p>

        <p>
          <strong>Completed Courses:</strong>{" "}
          {student.completed.join(", ")}
        </p>
      </section>

      <section className="panel">
        <h2>Available Courses</h2>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>Course Name</th>
                <th>Credits</th>
                <th>Prerequisite</th>
                <th>Seats</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {courses.map((course) => (
                <CourseRow
                  key={course.code}
                  course={course}
                  onTake={handleTake}
                />
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Show only the latest message */}
      {message && (
        <div
          className={
            message.type === "success"
              ? "success-message"
              : "error-message"
          }
        >
          {message.text}
        </div>
      )}

      {/* Registered courses panel */}
      <RegisteredList
        courses={registered}
        onDrop={handleDrop}
      />
    </div>
  );
}
