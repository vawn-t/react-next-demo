/**
 * LoadingSpinner — explicit loading indicator for client-side data fetching.
 *
 * Used by:
 *  - ClientProductList → shown while useEffect fetch is in-flight
 *
 * Intentionally NOT a skeleton — the raw spinner makes the "loading waterfall"
 * (empty shell → spinner → content) unmistakeable when comparing the Client
 * Component approach against the Server Component approach in /server-demo.
 */
export default function LoadingSpinner() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.25rem",
        padding: "5rem 2rem",
        textAlign: "center",
      }}
    >
      {/* Spinning ring */}
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: "50%",
          border: "3px solid var(--surface-raised)",
          borderTopColor: "var(--orange)",
          animation: "spin 0.8s linear infinite",
        }}
      />

      <div>
        <p
          style={{
            margin: 0,
            fontWeight: 600,
            color: "var(--text)",
            fontSize: "0.95rem",
          }}
        >
          Fetching from{" "}
          <code
            style={{
              color: "var(--orange)",
              background: "var(--surface-raised)",
              padding: "2px 6px",
              borderRadius: 4,
            }}
          >
            dummyjson.com/products
          </code>
        </p>
        <p
          style={{
            margin: "0.35rem 0 0",
            fontSize: "0.82rem",
            color: "var(--text-muted)",
          }}
        >
          🔴 useEffect fired after paint — waiting for DummyJSON…
        </p>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
