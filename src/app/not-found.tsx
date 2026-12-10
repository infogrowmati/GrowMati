import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you requested could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="form-page">
      <div className="container">
        <h1>We couldn’t find that page.</h1>
        <p>The link may be old or the page may have moved.</p>
        <Link href="/" className="underlined-link">Return to growমাটি</Link>
      </div>
    </main>
  );
}
