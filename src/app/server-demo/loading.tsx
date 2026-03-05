import ProductSkeleton from "@/components/ProductSkeleton";

/**
 * loading.tsx — server-demo
 *
 * Next.js wraps this segment in a React <Suspense> boundary automatically.
 * While the async Server Component (page.tsx) is awaiting fetchProducts(),
 * this UI is shown — on the server side, streamed to the browser immediately.
 *
 * KEY DIFFERENCE from client-demo:
 *  - Here, the skeleton is rendered on the SERVER and streamed via HTTP
 *  - In client-demo, the skeleton is rendered on the CLIENT after hydration
 *  - This means users see content faster with the server approach
 *
 * Reuses <ProductSkeleton /> so the card shimmer stays consistent.
 */
export default function ServerDemoLoading() {
  return (
    <main style={{ minHeight: "100vh", paddingBottom: "4rem" }}>
      {/* Header skeleton */}
      <div
        style={{
          borderBottom: "1px solid var(--border)",
          padding: "3rem 0 2.5rem",
        }}
      >
        <div className="container">
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
            <div className="skeleton" style={{ height: 22, width: 160, borderRadius: 99 }} />
            <div className="skeleton" style={{ height: 22, width: 100, borderRadius: 99 }} />
          </div>
          <div className="skeleton" style={{ height: 44, width: "42%", marginBottom: "0.75rem" }} />
          <div className="skeleton" style={{ height: 16, width: "62%", marginBottom: "0.5rem" }} />
          <div className="skeleton" style={{ height: 16, width: "45%", marginBottom: "2rem" }} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "0.75rem", maxWidth: 860 }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 64, borderRadius: "var(--radius-sm)" }} />
            ))}
          </div>
        </div>
      </div>

      {/* Note about server-side streaming */}
      <div className="container" style={{ paddingTop: "2rem" }}>
        <div className="callout" style={{ borderLeftColor: "var(--green)" }}>
          <strong>This skeleton was rendered on the server</strong> and streamed
          to your browser while <code>fetchProducts()</code> runs. No JavaScript
          required on the client to show this UI.
        </div>

        {/* Product grid skeleton — reuses the same ProductSkeleton card */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1.25rem", marginTop: "1.5rem" }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      </div>
    </main>
  );
}
