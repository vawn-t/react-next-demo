/**
 * loading.tsx — root segment (/)
 *
 * Next.js file convention: shown while the root page.tsx is loading.
 * Wraps the route in a React <Suspense> boundary automatically.
 *
 * Mirrors the structure of the home page:
 *  1. Hero section (title + subtitle + two CTA cards)
 *  2. Code comparison panel (two columns)
 *  3. Comparison table rows
 *  4. File conventions grid
 */
export default function RootLoading() {
  return (
    <main style={{ minHeight: "100vh", paddingBottom: "6rem" }}>
      {/* ── Hero skeleton ───────────────────────────────────────────────── */}
      <div
        style={{
          textAlign: "center",
          padding: "5rem 1.5rem 4rem",
          borderBottom: "1px solid var(--border)",
        }}
      >
        {/* Badge */}
        <div style={{ marginBottom: "1rem", display: "flex", justifyContent: "center" }}>
          <div className="skeleton" style={{ height: 22, width: 200, borderRadius: 99 }} />
        </div>

        {/* h1 */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
          <div className="skeleton" style={{ height: 52, width: "55%", borderRadius: 10 }} />
          <div className="skeleton" style={{ height: 52, width: "35%", borderRadius: 10 }} />
        </div>

        {/* Subtitle */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem", marginBottom: "2.5rem" }}>
          <div className="skeleton" style={{ height: 16, width: "42%" }} />
          <div className="skeleton" style={{ height: 16, width: "34%" }} />
        </div>

        {/* CTA cards */}
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          {[0, 1].map((i) => (
            <div
              key={i}
              className="skeleton"
              style={{ width: 260, height: 96, borderRadius: "var(--radius-md)" }}
            />
          ))}
        </div>
      </div>

      <div className="container" style={{ paddingTop: "3.5rem" }}>
        {/* ── Code comparison skeleton ───────────────────────────────────── */}
        <section style={{ marginBottom: "4rem" }}>
          <div className="skeleton" style={{ height: 28, width: 200, marginBottom: "0.5rem" }} />
          <div className="skeleton" style={{ height: 14, width: 360, marginBottom: "1.5rem" }} />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {[0, 1].map((i) => (
              <div
                key={i}
                className="skeleton"
                style={{ height: 280, borderRadius: "var(--radius-md)" }}
              />
            ))}
          </div>
        </section>

        {/* ── Comparison table skeleton ──────────────────────────────────── */}
        <section style={{ marginBottom: "4rem" }}>
          <div className="skeleton" style={{ height: 28, width: 220, marginBottom: "0.5rem" }} />
          <div className="skeleton" style={{ height: 14, width: 300, marginBottom: "1.5rem" }} />

          <div
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-md)",
              overflow: "hidden",
            }}
          >
            {/* Header row */}
            <div className="skeleton" style={{ height: 40, borderRadius: 0, opacity: 0.6 }} />
            {/* Data rows */}
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.5fr 1fr 1fr",
                  gap: "1rem",
                  padding: "0.75rem 1.25rem",
                  borderBottom: i < 7 ? "1px solid var(--border)" : "none",
                  alignItems: "center",
                  background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)",
                }}
              >
                <div className="skeleton" style={{ height: 12, width: "70%" }} />
                <div className="skeleton" style={{ height: 12, width: "80%" }} />
                <div className="skeleton" style={{ height: 12, width: "75%" }} />
              </div>
            ))}
          </div>
        </section>

        {/* ── File conventions skeleton ──────────────────────────────────── */}
        <section>
          <div className="skeleton" style={{ height: 28, width: 280, marginBottom: "0.5rem" }} />
          <div className="skeleton" style={{ height: 14, width: 340, marginBottom: "1.5rem" }} />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "0.75rem",
            }}
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="skeleton"
                style={{ height: 72, borderRadius: "var(--radius-sm)" }}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
