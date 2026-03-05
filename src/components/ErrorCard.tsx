"use client";

/**
 * ErrorCard — shared styled card wrapper for Next.js error boundaries.
 *
 * Used by:
 *  - client-demo/error.tsx
 *  - server-demo/error.tsx
 *
 * Renders the centred card shell, icon, title, error message, digest,
 * an optional callout, and the action buttons (Try Again / Back to Home).
 */
export default function ErrorCard({
  icon = "⚠️",
  title,
  error,
  reset,
  callout,
}: {
  icon?: string;
  title: string;
  error: Error & { digest?: string };
  reset: () => void;
  callout?: React.ReactNode;
}) {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          textAlign: "center",
          maxWidth: 520,
          padding: "2rem",
          background: "var(--surface)",
          border: "1px solid rgba(255,94,126,0.3)",
          borderRadius: "var(--radius-lg)",
          boxShadow: "0 0 40px rgba(255,94,126,0.08)",
        }}
      >
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>{icon}</div>
        <h2 style={{ color: "var(--danger)", fontSize: "1.25rem", margin: "0 0 0.75rem" }}>
          {title}
        </h2>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", margin: "0 0 0.5rem" }}>
          {error.message}
        </p>
        {error.digest && (
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.75rem",
              fontFamily: "var(--font-mono)",
              margin: "0 0 0.75rem",
              opacity: 0.6,
            }}
          >
            Digest: {error.digest}
          </p>
        )}

        {callout && (
          <div className="callout" style={{ textAlign: "left", marginBottom: "1.5rem" }}>
            {callout}
          </div>
        )}

        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn btn-primary" onClick={reset}>
            ↺ Try Again
          </button>
          <a href="/" className="btn btn-outline">
            ← Back to Home
          </a>
        </div>
      </div>
    </main>
  );
}
