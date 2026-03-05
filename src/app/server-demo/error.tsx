"use client";

/**
 * error.tsx — server-demo
 *
 * File convention: must be a Client Component (needs "use client").
 * If the async Server Component throws (e.g., fetchProducts() fails),
 * Next.js catches it and renders this error boundary automatically.
 *
 * Note: You cannot catch server component errors in the server component
 * itself — they bubble up to the nearest error.tsx boundary.
 *
 * Reuses <ErrorCard /> for consistent error card styling.
 */
import ErrorCard from "@/components/ErrorCard";

export default function ServerDemoError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorCard
      icon="🔥"
      title="Server fetch failed"
      error={error}
      reset={reset}
      callout={
        <>
          <strong>Server throws → error.tsx catches.</strong> The async Server
          Component&apos;s thrown error bubbles up to this Client Component Error
          Boundary. <code>reset()</code> re-runs the server fetch by re-rendering
          the segment.
        </>
      }
    />
  );
}
