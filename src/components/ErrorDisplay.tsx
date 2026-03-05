"use client";

/**
 * ErrorDisplay — reusable inline error UI with a retry callback.
 *
 * Used by:
 *  - ClientProductList  → shown when the useEffect fetch fails
 *  - error.tsx files    → can be embedded for consistent styling
 *
 * Props:
 *  - message  : human-readable error string
 *  - onRetry  : callback to re-trigger the failed operation
 */
export default function ErrorDisplay({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1rem",
        padding: "4rem 2rem",
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: "3rem" }}>⚠️</div>
      <h3 style={{ color: "var(--danger)", margin: 0 }}>Failed to load products</h3>
      <p style={{ color: "var(--text-muted)", maxWidth: 400, margin: 0 }}>{message}</p>
      <button className="btn btn-outline" onClick={onRetry}>
        ↺ Retry
      </button>
    </div>
  );
}
