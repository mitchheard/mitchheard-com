import type { Metadata } from "next";
import Link from "next/link";
import { publicNav } from "@/data/nav";

/* Shown for any URL that doesn't exist. The static export writes it to 404.html, which Render serves
   with a 404 status. Kept out of search. */
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <article>
      <header className="mb-12 md:mb-16">
        <p className="label mb-3">404</p>
        <h1 className="project-page-title">That page isn&rsquo;t here.</h1>
        <p className="work-lede">
          The link may be old, or mistyped. These pages do exist:
        </p>
      </header>
      <p className="meta not-found-links">
        {publicNav.map((item, i) => (
          <span key={item.href} className="contents">
            {i > 0 ? <span aria-hidden>·</span> : null}
            <Link href={item.href} className="tap">{item.label}</Link>
          </span>
        ))}
      </p>
    </article>
  );
}
