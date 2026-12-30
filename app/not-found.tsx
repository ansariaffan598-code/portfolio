import Link from "next/link";

export default function NotFound() {
  return (
    <section className="case wrap">
      <div className="case-head">
        <h1>This page doesn't exist</h1>
        <p className="lead">The link may be old or mistyped.</p>
      </div>
      <p className="next-project">
        <Link href="/">Go to the home page</Link>
      </p>
    </section>
  );
}
