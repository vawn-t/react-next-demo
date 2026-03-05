/**
 * ProductSkeleton — reusable shimmer placeholder for a single product card.
 *
 * Used by:
 *  - ClientProductList  → shown while useEffect is fetching
 *  - loading.tsx files  → shown by Next.js App Router on route transitions
 */
export default function ProductSkeleton() {
  return (
    <div className="card" style={{ overflow: "hidden" }}>
      <div className="skeleton" style={{ width: "100%", aspectRatio: "4/3" }} />
      <div style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
        <div className="skeleton" style={{ height: 16, width: "40%" }} />
        <div className="skeleton" style={{ height: 18, width: "85%" }} />
        <div className="skeleton" style={{ height: 14, width: "55%" }} />
        <div className="skeleton" style={{ height: 22, width: "35%", marginTop: "0.5rem" }} />
        <div className="skeleton" style={{ height: 13, width: "45%" }} />
      </div>
    </div>
  );
}
