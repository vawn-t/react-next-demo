import { Metadata } from "next";
import { fetchProducts } from "@/lib/api";
import ProductCard from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Server Component Demo — The Next.js Way",
  description:
    "Fetching products directly in an async Server Component — no API route, no useEffect, no loading state",
};

/**
 * ✅ THE NEXT.JS WAY — Async Server Component
 *
 * What disappears compared to the Client Component approach:
 *  ✅  No API route (no /api/products/route.ts needed)
 *  ✅  No useEffect
 *  ✅  No useState for loading / error / data
 *  ✅  No client JS bundle cost (this file never ships to the browser)
 *  ✅  Data is ready before the first byte hits the browser
 *  ✅  Secrets / env vars safe on server
 *
 * The loading state is handled by loading.tsx + React Suspense automatically.
 * The error state is handled by error.tsx + Next.js Error Boundary automatically.
 */
export default async function ServerDemoPage() {
  // ✅ Fetch directly — no API route needed!
  //    This runs on the server at request time (or build time with ISR).
  //    The browser never sees this code.
  const { products, total } = await fetchProducts(12);

  return (
    <main style={{ minHeight: "100vh", paddingBottom: "4rem" }}>
      {/* ── Page Header ──────────────────────────────── */}
      <div
        style={{
          background:
            "linear-gradient(180deg, rgba(34,211,165,0.08) 0%, transparent 100%)",
          borderBottom: "1px solid var(--border)",
          padding: "3rem 0 2.5rem",
        }}
      >
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
            <span className="badge badge-green">Server Component</span>
            <span className="badge" style={{ background: "rgba(255,255,255,0.05)", color: "var(--text-muted)" }}>
              async/await
            </span>
            <span className="badge" style={{ background: "rgba(255,255,255,0.05)", color: "var(--text-muted)" }}>
              {total} total
            </span>
          </div>
          <h1
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              fontWeight: 800,
              margin: "0 0 0.75rem",
              color: "var(--text)",
            }}
          >
            ✅ The{" "}
            <span style={{ color: "var(--green)" }}>Next.js</span> Way
          </h1>
          <p
            style={{
              fontSize: "1rem",
              color: "var(--text-muted)",
              maxWidth: 580,
              margin: "0 0 2rem",
              lineHeight: 1.7,
            }}
          >
            Products are fetched on the <strong style={{ color: "var(--text)" }}>server</strong>, HTML
            arrives pre-populated. No skeleton flash, no client JS for data fetching,
            no API route middleman.
          </p>

          {/* ── What disappeared ─────────────────────── */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: "0.75rem",
              maxWidth: 860,
            }}
          >
            {[
              { icon: "✅", label: "No API Route", detail: "0 extra files" },
              { icon: "✅", label: "No useEffect", detail: "Simpler code" },
              { icon: "✅", label: "No state variables", detail: "No boilerplate" },
              { icon: "✅", label: "One network hop", detail: "Server → DummyJSON" },
              { icon: "✅", label: "Zero JS bundle cost", detail: "Never ships to browser" },
              { icon: "✅", label: "Data on first render", detail: "HTML arrives ready" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-sm)",
                  padding: "0.65rem 0.875rem",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "8px",
                  fontSize: "0.82rem",
                }}
              >
                <span style={{ fontSize: "1rem", flexShrink: 0 }}>{item.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, color: "var(--text)" }}>{item.label}</div>
                  <div style={{ color: "var(--text-muted)", marginTop: 2 }}>{item.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Architecture callout ─────────────────────── */}
      <div className="container" style={{ paddingTop: "2rem" }}>
        <div className="callout" style={{ borderLeftColor: "var(--green)" }}>
          <strong>Data flow:</strong> Request arrives at Next.js →{" "}
          <code>fetchProducts()</code> called directly on server → DummyJSON
          responds → HTML with products rendered and streamed to browser. One hop.
          The browser receives a fully-rendered page.
        </div>

        {/* ── Product grid ─────────────────────────── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
}
