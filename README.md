# Next.js: Client vs Server Components

> A hands-on demo comparing the **React Client Component** pattern (`useEffect` + API route) against **async Server Components** (direct data fetching) in the Next.js App Router.

---

## Purpose

Most React developers learn to fetch data with `useEffect` + `fetch` — the "React Brain" way. Next.js App Router introduces async Server Components that eliminate much of that boilerplate. This project builds **the same product list page twice** so you can see exactly what disappears.

| | 🧠 Client Component | ✅ Server Component |
|---|---|---|
| Directive | `"use client"` required | None — default |
| Data fetching | `useEffect` + `fetch` | `async/await` directly |
| API Route | Required (`/api/products`) | Not needed |
| Loading state | Manual `useState` | `loading.tsx` auto-wraps |
| Error state | Manual `useState` | `error.tsx` auto-wraps |
| JS bundle | Ships to browser | Never ships |
| Data on first render | No — spinner first | Yes — pre-rendered |

---

## Routes

| Route | Description |
|---|---|
| `/` | Home — side-by-side comparison, code snippets, file convention guide |
| `/client-demo` | 🧠 Client Component — `useEffect` → `fetch` → DummyJSON, with explicit loading spinner |
| `/server-demo` | ✅ Server Component — `async`/`await` directly on the server, no API route |

---

## App Router File Conventions Demonstrated

```
app/
├── layout.tsx          Root layout — NavBar, fonts, global CSS
├── loading.tsx         Root loading skeleton
├── not-found.tsx       404 page (shown when notFound() is called or route missing)
├── page.tsx            Home page
│
├── client-demo/
│   ├── layout.tsx      Segment layout — orange accent stripe + metadata
│   ├── loading.tsx     Page-level skeleton (shown on navigation)
│   ├── error.tsx       Error boundary (must be "use client")
│   └── page.tsx        Client demo page
│
└── server-demo/
    ├── layout.tsx      Segment layout — green accent stripe + metadata
    ├── loading.tsx     Skeleton streamed from server while data loads
    ├── error.tsx       Error boundary — catches async server throws
    └── page.tsx        Async Server Component page
```

---

## Getting Started

### Prerequisites

- **Node.js** 18.17 or later
- **pnpm** (recommended) — install with `npm i -g pnpm`

### Install

```bash
git clone git@github.com:vawn-t/react-next-demo.git
cd react-next-demo
pnpm install
```

### Run in development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Changes to any file are reflected instantly via Hot Module Replacement (Turbopack).

### Build for production

```bash
pnpm build
```

This outputs the build manifest showing which routes are **Static (`○`)** vs **Dynamic (`ƒ`)**:

```
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /client-demo
└ ○ /server-demo
```

> `/server-demo` becomes **Dynamic (`ƒ`)** when `cache: "no-store"` is used in `lib/api.ts`,
> and **Static (`○`)** when `cache: "default"` or `next: { revalidate }` is used.

### Run production build

```bash
pnpm build && pnpm start
```

---

## Project Structure

```
src/
├── app/                        Next.js App Router pages & conventions
│   ├── api/products/route.ts   API Route (used by client-demo in the "API route" variant)
│   ├── client-demo/            Client Component demo segment
│   ├── server-demo/            Server Component demo segment
│   ├── globals.css             Design tokens + shared utility classes
│   ├── layout.tsx              Root layout
│   ├── loading.tsx             Root loading skeleton
│   ├── not-found.tsx           404 page
│   └── page.tsx                Home page
│
├── components/
│   ├── ClientProductList.tsx   "use client" — manages loading/error/data state
│   ├── ErrorCard.tsx           Shared full-page error card (for error.tsx boundaries)
│   ├── ErrorDisplay.tsx        Inline error + retry button (for client-side errors)
│   ├── LoadingSpinner.tsx      Orange spinner shown while useEffect fetches
│   ├── NavBar.tsx              Top navigation bar
│   ├── ProductCard.tsx         Single product card
│   └── ProductSkeleton.tsx     Shimmer placeholder card (reused in loading.tsx files)
│
├── lib/
│   └── api.ts                  fetchProducts() — called directly in Server Components
│
└── types/
    └── product.ts              Product and ProductsResponse TypeScript types
```

---

## Key Concepts

### Why does `/client-demo` stay Static even with `useEffect`?

The `page.tsx` itself has no async data fetching — it's just markup. The actual fetching happens inside `<ClientProductList>` **in the browser after hydration**. So Next.js can safely pre-render the page shell at build time.

### Why does `/server-demo` become Dynamic with `cache: "no-store"`?

The `page.tsx` calls `fetchProducts()` on every request with `cache: "no-store"`, which tells Next.js the response can never be cached — so it must render on demand.

### What triggers `loading.tsx`?

Next.js wraps each segment in a `<Suspense>` boundary using `loading.tsx`. It shows during:
- **Client-side navigation** to the route
- **Server-side streaming** while an async Server Component is awaiting data

---

## Tech Stack

| Tool | Version |
|---|---|
| Next.js | 16.x (App Router, Turbopack) |
| React | 19.x |
| TypeScript | 5.x |
| Tailwind CSS | 4.x (design tokens only) |
| Data source | [DummyJSON](https://dummyjson.com) public API |

---

## License

MIT
