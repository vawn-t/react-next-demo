import ClientProductList from "../../components/ClientProductList";

export default function ClientDemoPage() {
  return (
    <main style={{ minHeight: "100vh", paddingBottom: "4rem" }}>
      {/* ── Page Header ───────────────────────────────── */}
      <div
        style={{
          background:
            "linear-gradient(180deg, rgba(255,140,66,0.08) 0%, transparent 100%)",
          borderBottom: "1px solid var(--border)",
          padding: "3rem 0 2.5rem",
        }}
      >
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
            <span className="badge badge-orange">Client Component</span>
            <span className="badge" style={{ background: "rgba(255,255,255,0.05)", color: "var(--text-muted)" }}>
              &apos;use client&apos;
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
            🧠 The{" "}
            <span style={{ color: "var(--orange)" }}>React Brain</span> Way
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
            Products fetched client-side via <code style={{ color: "var(--orange)", background: "var(--surface-raised)", padding: "2px 6px", borderRadius: 4 }}>useEffect</code>{" "}
            → <code style={{ color: "var(--orange)", background: "var(--surface-raised)", padding: "2px 6px", borderRadius: 4 }}>fetch("/api/products")</code>{" "}
            → API Route → DummyJSON. Watch the skeleton shimmer on first load.
          </p>

          {/* ── What's happening ─────────────────────── */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: "0.75rem",
              maxWidth: 860,
            }}
          >
            {[
              { icon: "🔴", label: "API Route created", cost: "Extra file to maintain" },
              { icon: "🔴", label: "useEffect required", cost: "Logic in component" },
              { icon: "🔴", label: "3 state variables", cost: "loading, error, data" },
              { icon: "🔴", label: "Extra network hop", cost: "Browser → Next → API" },
              { icon: "🔴", label: "JS bundle cost", cost: "Ships to the browser" },
              { icon: "🔴", label: "Post-paint fetch", cost: "No data on first render" },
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
                  <div style={{ color: "var(--text-muted)", marginTop: 2 }}>{item.cost}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Architecture callout ──────────────────────── */}
      <div className="container" style={{ paddingTop: "2rem" }}>
        <div className="callout">
          <strong>Data flow:</strong> Browser renders empty shell →{" "}
          <code>useEffect</code> fires after paint → <code>fetch("/api/products")</code>{" "}
          → Next.js API Route handler → DummyJSON API → data flows back → React
          re-renders with products. Two network round-trips.
        </div>

        {/* ── Product grid (client component) ──────── */}
        <ClientProductList />
      </div>
    </main>
  );
}
