"use client";

/**
 * 🧠 THE REACT BRAIN WAY — Client Component
 *
 * What's happening here:
 *  1. This component ships as JavaScript to the browser (adds to bundle)
 *  2. Browser renders NOTHING useful, THEN fires a fetch() directly to DummyJSON
 *  3. We must manage: loading state, error state, data state manually
 *  4. useEffect runs AFTER paint — the loading spinner below is proof of that
 *
 * Compare with /server-demo where none of this is needed.
 */

import { useEffect, useState } from "react";
import { Product, ProductsResponse } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import ErrorDisplay from "@/components/ErrorDisplay";
import LoadingSpinner from "@/components/LoadingSpinner";

const DUMMYJSON_URL = "https://dummyjson.com/products";

// ── Main Client Component ─────────────────────────────────────────────────────
export default function ClientProductList() {
  // 🔴 State trio required in every client-side data-fetch component
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = async () => {
    setLoading(true);
    setError(null);

    try {
      // 🔴 Fetch directly from DummyJSON in the browser
      //    No API route middleman — but secrets, CORS, and env vars
      //    must be handled carefully in real apps.
      const res = await fetch(`${DUMMYJSON_URL}?limit=12`);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }
      const data: ProductsResponse = await res.json();
      setProducts(data.products);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // 🔴 useEffect: runs AFTER the component mounts on the client
  //    Causes a "loading waterfall": empty shell → spinner → content
  useEffect(() => {
    loadProducts();
  }, []);

  if (loading) return <LoadingSpinner />;

  if (error) {
    return <ErrorDisplay message={error} onRetry={loadProducts} />;
  }

  return (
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
  );
}
