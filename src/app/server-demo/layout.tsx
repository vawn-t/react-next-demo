import { Metadata } from "next";

/**
 * layout.tsx — server-demo
 *
 * Segment-level layout wrapping the /server-demo route.
 *
 * Responsibilities:
 *  - Provides the <main> shell with common spacing shared by page, loading,
 *    and error states for this segment.
 *  - Exports segment-level metadata (openGraph, twitter, keywords).
 *    Page-level metadata merges on top of this — page title/description
 *    always wins.
 *  - A good place to add any server-demo-specific providers, analytics, or
 *    side panels in the future without touching the root layout.
 *
 * Next.js will compose this between the root layout (NavBar, fonts, etc.)
 * and the page / loading / error file for this segment.
 *
 * Note: This is a Server Component — it can safely import server-only
 * utilities and run async code (e.g. session checks, A/B flags) here.
 */

export const metadata: Metadata = {
  title: {
    // Used when a child page doesn't export its own title
    default: "Server Component Demo",
    // Child pages export title as a plain string → fills %s
    template: "%s | Server Demo",
  },
  description:
    "Fetching products directly inside an async Server Component — no API route, no useEffect, no loading state boilerplate. Compare with the Client Component approach.",
  keywords: [
    "React",
    "Server Component",
    "async",
    "await",
    "Next.js",
    "Server-side rendering",
    "Streaming",
    "React Suspense",
    "No useEffect",
  ],
  authors: [{ name: "Next.js Demo" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Server Component Demo — The Next.js Way",
    description:
      "See how async Server Components fetch data directly on the server — no API route, no useEffect, no state variables, no client JS bundle cost.",
    siteName: "Next.js: Client vs Server Components",
  },
  twitter: {
    card: "summary_large_image",
    title: "Server Component Demo — The Next.js Way",
    description:
      "Request → fetchProducts() on the server → DummyJSON. One hop. HTML arrives pre-populated. No skeleton flash. No client JS for data fetching.",
  },
};

export default function ServerDemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* ── Segment-scoped accent banner ──────────────────────────────────
          A thin top-border glow in the green/server colour so the segment
          has a visual identity distinct from the client-demo segment.
      ────────────────────────────────────────────────────────────────── */}
      <div
        style={{
          height: 3,
          background:
            "linear-gradient(90deg, transparent 0%, var(--green) 50%, transparent 100%)",
          opacity: 0.6,
        }}
        aria-hidden="true"
      />

      {children}
    </>
  );
}
