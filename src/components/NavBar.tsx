import Link from "next/link";

interface NavItem {
  href: string;
  label: string;
  tag?: string;
  tagColor?: "green" | "orange" | "purple";
}

const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/client-demo", label: "Client Component", tag: "useEffect", tagColor: "orange" },
  { href: "/server-demo", label: "Server Component", tag: "async/await", tagColor: "green" },
];

export default function NavBar() {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "rgba(13, 15, 23, 0.85)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid var(--border)",
        padding: "0 1.5rem",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          height: "60px",
          gap: "2rem",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            textDecoration: "none",
            fontWeight: 800,
            fontSize: "1rem",
            letterSpacing: "-0.02em",
            flexShrink: 0,
          }}
        >
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: "var(--accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.8rem",
            }}
          >
            ▲
          </span>
          <span className="gradient-text">Next.js Demo</span>
        </Link>

        {/* Nav links */}
        <div style={{ display: "flex", gap: "0.25rem", alignItems: "center", marginLeft: "auto" }}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 12px",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "0.875rem",
                fontWeight: 500,
                color: "var(--text-muted)",
                transition: "all 0.15s ease",
              }}
              className="nav-link"
            >
              {item.label}
              {item.tag && (
                <span className={`badge badge-${item.tagColor}`}>
                  {item.tag}
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* Nav link hover style via global */}
      <style>{`
        .nav-link:hover {
          color: var(--text) !important;
          background: var(--surface-raised) !important;
        }
      `}</style>
    </nav>
  );
}
