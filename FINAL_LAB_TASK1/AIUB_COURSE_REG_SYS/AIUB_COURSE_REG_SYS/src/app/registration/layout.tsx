
import Link from "next/link";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="registration-container">
      <nav className="navbar">
        <div className="brand">
          AIUB Course Registration
        </div>

        <div className="nav-links">
          <Link href="/registration">Home</Link>
          <Link href="/registration/courses">Courses</Link>
          <Link href="/registration/register">Register</Link>
        </div>
      </nav>

      <main className="main-content">
        {children}
      </main>
    </div>
  );
}
