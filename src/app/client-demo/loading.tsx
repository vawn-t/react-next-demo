import ProductSkeleton from "@/components/ProductSkeleton";

/**
 * loading.tsx — client-demo
 *
 * Shown by Next.js App Router while the page segment is loading.
 * For client-demo the page.tsx itself is a Server Component (no "use client"),
 * so this loading.tsx triggers on navigation. The actual client-side
 * loading skeleton lives inside ClientProductList.tsx (shown after hydration).
 *
 * This file demonstrates the `loading.tsx` file convention.
 * Reuses <ProductSkeleton /> so the shimmer style stays consistent.
 */
export default function ClientDemoLoading() {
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
            <div className="skeleton" style={{ height: 22, width: 140, borderRadius: 99 }} />
            <div className="skeleton" style={{ height: 22, width: 100, borderRadius: 99 }} />
          </div>
          <div className="skeleton" style={{ height: 44, width: "40%", marginBottom: "0.75rem" }} />
          <div className="skeleton" style={{ height: 16, width: "60%", marginBottom: "0.5rem" }} />
          <div className="skeleton" style={{ height: 16, width: "45%", marginBottom: "2rem" }} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "0.75rem", maxWidth: 860 }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="skeleton"
                style={{ height: 64, borderRadius: "var(--radius-sm)" }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Product grid skeleton — reuses the same ProductSkeleton card */}
      <div className="container" style={{ paddingTop: "2rem" }}>
        <div className="skeleton" style={{ height: 56, borderRadius: "var(--radius-sm)", marginBottom: "1.5rem" }} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1.25rem" }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      </div>
    </main>
  );
}
