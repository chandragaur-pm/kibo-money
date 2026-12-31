import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap page narrow" style={{ textAlign: "center", padding: "60px 0" }}>
      <p className="eyebrow">404</p>
      <h1>This page took a <b>different path.</b></h1>
      <p className="lead">The link may be old or mistyped. Here are some good places to start.</p>
      <p>
        <Link className="btn" href="/">Home</Link>{" "}
        <Link className="btn ghost" href="/tools/loan-cost">Loan cost calculator</Link>{" "}
        <Link className="btn ghost" href="/blog">Blog</Link>
      </p>
    </div>
  );
}
