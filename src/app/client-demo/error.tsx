"use client";

/**
 * error.tsx — client-demo
 *
 * File convention: must be a Client Component (needs "use client").
 * Automatically rendered when the page or a child component throws.
 * Has access to `error` (the thrown Error) and `reset` (retry function).
 *
 * Reuses <ErrorCard /> for consistent error card styling.
 */
import ErrorCard from "@/components/ErrorCard";

export default function ClientDemoError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorCard
      icon="⚠️"
      title="Something went wrong"
      error={error}
      reset={reset}
      callout={
        <>
          <strong>error.tsx</strong> is a Next.js file convention. It wraps the route
          segment in a React Error Boundary automatically.
        </>
      }
    />
  );
}
