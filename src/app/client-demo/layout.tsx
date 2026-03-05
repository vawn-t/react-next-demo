import { Metadata } from "next";

/**
 * layout.tsx — client-demo
 *
 * Segment-level layout wrapping the /client-demo route.
 *
 * Responsibilities:
 *  - Provides the <main> shell with common spacing shared by page, loading,
 *    and error states for this segment.
 *  - Exports segment-level metadata (openGraph, twitter, keywords).
 *    Page-level metadata merges on top of this — page title/description
 *    always wins.
 *  - A good place to add any client-demo-specific providers, analytics, or
 *    side panels in the future without touching the root layout.
 *
 * Next.js will compose this between the root layout (NavBar, fonts, etc.)
 * and the page / loading / error file for this segment.
 */

export const metadata: Metadata = {
  title: {
    // Used when a child page doesn't export its own title
    default: "Client Component Demo",
    // Child pages export title as a plain string → fills %s
    template: "%s | Client Demo",
  },
  description:
    "Fetching products using the classic React brain pattern: useEffect + fetch to an API route. Compare with the Server Component approach.",
  keywords: [
    "React",
    "Client Component",
    "useEffect",
    "useState",
    "fetch",
    "API Route",
    "Next.js",
    "Client-side rendering",
  ],
  authors: [{ name: "Next.js Demo" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Client Component Demo — The React Brain Way",
    description:
      "See how Client Components use useEffect + an API route to fetch data. Every step visualised: loading skeleton, error boundary, and the full client bundle cost.",
    siteName: "Next.js: Client vs Server Components",
  },
  twitter: {
    card: "summary_large_image",
    title: "Client Component Demo — The React Brain Way",
    description:
      "useEffect → fetch('/api/products') → API Route → DummyJSON. Two network hops, a loading skeleton, 3 state variables — all visualised.",
  },
};

export default function ClientDemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* ── Segment-scoped accent banner ──────────────────────────────────
          A thin top-border glow in the orange/client colour so the segment
          has a visual identity distinct from the server-demo segment.
      ────────────────────────────────────────────────────────────────── */}
      <div
        style={{
          height: 3,
          background:
            "linear-gradient(90deg, transparent 0%, var(--orange) 50%, transparent 100%)",
          opacity: 0.6,
        }}
        aria-hidden="true"
      />

      {children}
    </>
  );
}
