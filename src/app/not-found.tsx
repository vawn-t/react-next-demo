import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description: "The page you are looking for doesn't exist.",
};

/**
 * not-found.tsx — root app segment
 *
 * Next.js file convention: automatically rendered when:
 *  1. Any route segment calls `notFound()` from "next/navigation"
 *  2. A URL doesn't match any defined route
 *
 * Lives at the root app/ level so it catches 404s from all routes.
 * This is a Server Component — no "use client" needed.
 */
export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        /* Subtle radial glow from the accent colour */
        background:
          "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(108,99,255,0.08) 0%, transparent 70%)",
      }}
    >
      <div
        style={{
          textAlign: "center",
          maxWidth: 520,
          width: "100%",
        }}
      >
        {/* ── Giant 404 number ──────────────────── */}
        <div
          style={{
            fontSize: "clamp(6rem, 20vw, 10rem)",
            fontWeight: 900,
            lineHeight: 1,
            letterSpacing: "-0.06em",
            background: "linear-gradient(135deg, var(--accent) 0%, var(--green) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: "1.5rem",
            userSelect: "none",
          }}
        >
          404
        </div>

        {/* ── Heading ───────────────────────────── */}
        <h1
          style={{
            fontSize: "clamp(1.25rem, 3vw, 1.75rem)",
            fontWeight: 700,
            color: "var(--text)",
            margin: "0 0 0.75rem",
          }}
        >
          Page not found
        </h1>

        {/* ── Body copy ─────────────────────────── */}
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.95rem",
            lineHeight: 1.7,
            margin: "0 0 2rem",
          }}
        >
          The route you visited doesn&apos;t exist. It may have been moved,
          deleted, or you may have typed the URL incorrectly.
        </p>

        {/* ── File convention callout ────────────── */}
        <div className="callout" style={{ textAlign: "left", marginBottom: "2rem" }}>
          <strong>not-found.tsx</strong> is a Next.js file convention. It is
          rendered automatically when a route segment calls{" "}
          <code>notFound()</code> from{" "}
          <code>&quot;next/navigation&quot;</code>, or when no route matches the
          requested URL.
        </div>

        {/* ── Quick nav links ───────────────────── */}
        <div
          style={{
            display: "flex",
            gap: "0.75rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link href="/" className="btn btn-primary">
            ← Back to Home
          </Link>
          <Link href="/client-demo" className="btn btn-outline">
            Client Demo
          </Link>
          <Link href="/server-demo" className="btn btn-outline">
            Server Demo
          </Link>
        </div>
      </div>
    </main>
  );
}
