import type { Metadata } from "next";
import Link from "next/link";

/* Shown for any URL that doesn't exist. The static export writes it to 404.html, which Render serves
   with a 404 status. Kept out of search. Deliberately short: the nav above already lists every page. */
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <article>
      <h1 className="project-page-title">That page isn&rsquo;t here.</h1>
      <p className="work-lede">
        <Link href="/">Back to the home page</Link>
      </p>
    </article>
  );
}
