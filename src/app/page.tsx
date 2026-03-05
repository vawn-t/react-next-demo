import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client vs Server Components — Next.js Demo",
  description:
    "A side-by-side comparison of Client Components and async Server Components in Next.js App Router.",
};

const comparisonRows = [
  {
    aspect: "Directive",
    client: '"use client" required',
    server: "None — default",
    clientBad: true,
  },
  {
    aspect: "API Route",
    client: "Required (/api/products)",
    server: "Not needed ✅",
    clientBad: true,
  },
  {
    aspect: "useEffect",
    client: "Required for fetching",
    server: "Not needed ✅",
    clientBad: true,
  },
  {
    aspect: "Loading state",
    client: "Managed manually (useState)",
    server: "loading.tsx auto-wraps ✅",
    clientBad: true,
  },
  {
    aspect: "Error state",
    client: "Managed manually (useState)",
    server: "error.tsx auto-wraps ✅",
    clientBad: true,
  },
  {
    aspect: "JS Bundle",
    client: "Ships to browser 🔴",
    server: "Never ships ✅",
    clientBad: true,
  },
  {
    aspect: "Data on first render",
    client: "No — skeleton first",
    server: "Yes — pre-rendered ✅",
    clientBad: true,
  },
  {
    aspect: "Network hops",
    client: "2 (Browser→Next→API)",
    server: "1 (Server→API) ✅",
    clientBad: true,
  },
  {
    aspect: "Env vars / secrets",
    client: "Exposed to browser 🔴",
    server: "Server only ✅",
    clientBad: true,
  },
  {
    aspect: "Can use React hooks",
    client: "Yes ✅",
    server: "No",
    clientBad: false,
  },
  {
    aspect: "Can handle events",
    client: "Yes ✅",
    server: "No",
    clientBad: false,
  },
  {
    aspect: "Can access browser APIs",
    client: "Yes ✅",
    server: "No",
    clientBad: false,
  },
];

const fileConventions = [
  {
    file: "page.tsx",
    description: "The UI for a route segment",
    required: true,
  },
  {
    file: "layout.tsx",
    description: "Shared UI wrapper, persists across navigation",
    required: false,
  },
  {
    file: "loading.tsx",
    description: "Auto-wraps with <Suspense>, shown while awaiting",
    required: false,
  },
  {
    file: "error.tsx",
    description: "Auto-wraps with Error Boundary, must be 'use client'",
    required: false,
  },
  {
    file: "not-found.tsx",
    description: "Rendered when notFound() is called or 404",
    required: false,
  },
  {
    file: "route.ts",
    description: "API endpoint (GET, POST…), no UI",
    required: false,
  },
];

export default function HomePage() {
  return (
    <main style={{ minHeight: "100vh", paddingBottom: "6rem" }}>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <div
        style={{
          textAlign: "center",
          padding: "5rem 1.5rem 4rem",
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(108,99,255,0.18), transparent)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div style={{ marginBottom: "1rem" }}>
          <span className="badge badge-purple" style={{ fontSize: "0.8rem" }}>
            Next.js App Router · React 19
          </span>
        </div>
        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 900,
            margin: "0 0 1rem",
            letterSpacing: "-0.04em",
          }}
        >
          <span className="gradient-text">Client</span>
          {" vs "}
          <span style={{ color: "var(--green)" }}>Server</span>
          <br />
          Components
        </h1>
        <p
          style={{
            fontSize: "1.05rem",
            color: "var(--text-muted)",
            maxWidth: 520,
            margin: "0 auto 2.5rem",
            lineHeight: 1.8,
          }}
        >
          The same product list page built two ways. Switch between them to see
          exactly what the Server Component approach eliminates.
        </p>

        {/* CTA cards */}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/client-demo"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "6px",
              padding: "1.25rem 1.5rem",
              background: "var(--surface)",
              border: "1px solid rgba(255,140,66,0.3)",
              borderRadius: "var(--radius-md)",
              textDecoration: "none",
              width: 260,
              transition: "all 0.2s ease",
            }}
            className="demo-card"
          >
            <span className="badge badge-orange">Client Component</span>
            <span style={{ fontWeight: 700, fontSize: "1rem", color: "var(--text)" }}>
              🧠 React Brain Way
            </span>
            <span style={{ fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
              useEffect + fetch + API route + manual state
            </span>
          </Link>

          <Link
            href="/server-demo"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "6px",
              padding: "1.25rem 1.5rem",
              background: "var(--surface)",
              border: "1px solid rgba(34,211,165,0.3)",
              borderRadius: "var(--radius-md)",
              textDecoration: "none",
              width: 260,
              transition: "all 0.2s ease",
            }}
            className="demo-card"
          >
            <span className="badge badge-green">Server Component</span>
            <span style={{ fontWeight: 700, fontSize: "1rem", color: "var(--text)" }}>
              ✅ The Next.js Way
            </span>
            <span style={{ fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
              async/await directly, no API route, no state
            </span>
          </Link>
        </div>
      </div>

      <div className="container" style={{ paddingTop: "3.5rem" }}>
        {/* ── Code Comparison ─────────────────────────────────────────── */}
        <section style={{ marginBottom: "4rem" }}>
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: 800,
              marginBottom: "0.5rem",
              letterSpacing: "-0.02em",
            }}
          >
            Side-by-Side Code
          </h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
            Same goal — fetch and render a product list — radically different complexity.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
            }}
          >
            {/* Client code */}
            <div
              style={{
                background: "var(--surface)",
                border: "1px solid rgba(255,140,66,0.25)",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "0.75rem 1rem",
                  background: "rgba(255,140,66,0.07)",
                  borderBottom: "1px solid rgba(255,140,66,0.15)",
                }}
              >
                <span className="badge badge-orange">Client</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                  page.tsx + api/products/route.ts
                </span>
              </div>
              <pre
                style={{
                  margin: 0,
                  padding: "1rem",
                  fontSize: "0.72rem",
                  lineHeight: 1.7,
                  overflowX: "auto",
                  color: "var(--text)",
                  fontFamily: "var(--font-mono)",
                }}
              >{`// api/products/route.ts  ← 🔴 extra file
export async function GET(req) {
  const data = await fetchProducts()
  return NextResponse.json(data)
}

// page.tsx
"use client"  // ← 🔴 bundles to browser

export default function Page() {
  // 🔴 3 state variables
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // 🔴 useEffect: fires AFTER paint
  useEffect(() => {
    fetch("/api/products")  // ← 🔴 extra hop
      .then(r => r.json())
      .then(d => setData(d.products))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Skeleton />
  if (error)   return <Error />
  return <Grid products={data} />
}`}</pre>
            </div>

            {/* Server code */}
            <div
              style={{
                background: "var(--surface)",
                border: "1px solid rgba(34,211,165,0.25)",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "0.75rem 1rem",
                  background: "rgba(34,211,165,0.07)",
                  borderBottom: "1px solid rgba(34,211,165,0.15)",
                }}
              >
                <span className="badge badge-green">Server</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                  page.tsx only
                </span>
              </div>
              <pre
                style={{
                  margin: 0,
                  padding: "1rem",
                  fontSize: "0.72rem",
                  lineHeight: 1.7,
                  overflowX: "auto",
                  color: "var(--text)",
                  fontFamily: "var(--font-mono)",
                }}
              >{`// No API route needed ✅


// page.tsx — no "use client" ✅
// (never ships to the browser)

export default async function Page() {
  // ✅ Direct fetch, one hop
  const { products } = await fetchProducts()
  // No loading state ✅
  // No error state ✅  (→ error.tsx handles it)
  // Data arrives pre-rendered ✅




  return <Grid products={products} />
}`}</pre>
            </div>
          </div>
        </section>

        {/* ── Comparison Table ─────────────────────────────────────── */}
        <section style={{ marginBottom: "4rem" }}>
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: 800,
              marginBottom: "0.5rem",
              letterSpacing: "-0.02em",
            }}
          >
            Detailed Comparison
          </h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
            What each approach requires or eliminates.
          </p>

          <div
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-md)",
              overflow: "hidden",
            }}
          >
            {/* Table header */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.5fr 1fr 1fr",
                padding: "0.75rem 1.25rem",
                background: "var(--surface-raised)",
                borderBottom: "1px solid var(--border)",
                fontSize: "0.78rem",
                fontWeight: 700,
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              <span>Aspect</span>
              <span>🧠 Client Component</span>
              <span>✅ Server Component</span>
            </div>

            {comparisonRows.map((row, i) => (
              <div
                key={row.aspect}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.5fr 1fr 1fr",
                  padding: "0.75rem 1.25rem",
                  borderBottom:
                    i < comparisonRows.length - 1
                      ? "1px solid var(--border)"
                      : "none",
                  fontSize: "0.83rem",
                  alignItems: "center",
                  background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)",
                }}
              >
                <span style={{ color: "var(--text)", fontWeight: 500 }}>
                  {row.aspect}
                </span>
                <span style={{ color: row.clientBad ? "var(--orange)" : "var(--green)" }}>
                  {row.client}
                </span>
                <span style={{ color: !row.clientBad ? "var(--orange)" : "var(--green)" }}>
                  {row.server}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── File Conventions ──────────────────────────────────────── */}
        <section style={{ marginBottom: "4rem" }}>
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: 800,
              marginBottom: "0.5rem",
              letterSpacing: "-0.02em",
            }}
          >
            App Router File Conventions
          </h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
            Special filenames that Next.js recognizes in any route segment folder.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "0.75rem",
            }}
          >
            {fileConventions.map((f) => (
              <div
                key={f.file}
                style={{
                  background: "var(--surface)",
                  border: `1px solid ${f.required ? "rgba(108,99,255,0.3)" : "var(--border)"}`,
                  borderRadius: "var(--radius-sm)",
                  padding: "1rem 1.125rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <code
                    style={{
                      color: "var(--accent)",
                      background: "var(--accent-glow)",
                      padding: "3px 8px",
                      borderRadius: "5px",
                      fontSize: "0.83rem",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {f.file}
                  </code>
                  {f.required && (
                    <span className="badge badge-purple">Required</span>
                  )}
                </div>
                <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "0.82rem", lineHeight: 1.5 }}>
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── When to use each ─────────────────────────────────────── */}
        <section>
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: 800,
              marginBottom: "1.5rem",
              letterSpacing: "-0.02em",
            }}
          >
            When to Use Each
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {/* Client */}
            <div
              style={{
                background: "var(--surface)",
                border: "1px solid rgba(255,140,66,0.25)",
                borderRadius: "var(--radius-md)",
                padding: "1.5rem",
              }}
            >
              <h3 style={{ fontSize: "1rem", color: "var(--orange)", marginBottom: "1rem", marginTop: 0 }}>
                🧠 Use Client Components when…
              </h3>
              {[
                "onClick, onChange — event handlers",
                "useState, useReducer — state",
                "useEffect — side effects / subscriptions",
                "Browser APIs (localStorage, geolocation)",
                "Custom hooks that use the above",
                "Third-party libs that need browser env",
              ].map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    gap: "8px",
                    fontSize: "0.83rem",
                    padding: "0.4rem 0",
                    borderBottom: "1px solid var(--border)",
                    color: "var(--text-muted)",
                  }}
                >
                  <span style={{ color: "var(--orange)", flexShrink: 0 }}>→</span>
                  {item}
                </div>
              ))}
            </div>

            {/* Server */}
            <div
              style={{
                background: "var(--surface)",
                border: "1px solid rgba(34,211,165,0.25)",
                borderRadius: "var(--radius-md)",
                padding: "1.5rem",
              }}
            >
              <h3 style={{ fontSize: "1rem", color: "var(--green)", marginBottom: "1rem", marginTop: 0 }}>
                ✅ Use Server Components when…
              </h3>
              {[
                "Fetching data (databases, APIs)",
                "Accessing env vars / secrets",
                "Large dependencies (stay off bundle)",
                "Static or near-static content",
                "Rendering backend data on first load",
                "Anything that doesn't need interactivity",
              ].map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    gap: "8px",
                    fontSize: "0.83rem",
                    padding: "0.4rem 0",
                    borderBottom: "1px solid var(--border)",
                    color: "var(--text-muted)",
                  }}
                >
                  <span style={{ color: "var(--green)", flexShrink: 0 }}>→</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <style>{`
        .demo-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow);
        }
      `}</style>
    </main>
  );
}
