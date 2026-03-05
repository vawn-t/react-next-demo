import { Product } from "@/types/product";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discountedPrice = (
    product.price * (1 - product.discountPercentage / 100)
  ).toFixed(2);

  const stars = Math.round(product.rating);

  return (
    <div className="card" style={{ display: "flex", flexDirection: "column" }}>
      {/* Thumbnail */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "4/3",
          background: "var(--surface-raised)",
          overflow: "hidden",
        }}
      >
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          style={{ objectFit: "cover" }}
        />
        {/* Discount badge */}
        {product.discountPercentage > 0 && (
          <div
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              background: "var(--danger)",
              color: "white",
              fontSize: "0.72rem",
              fontWeight: 700,
              padding: "3px 8px",
              borderRadius: "6px",
            }}
          >
            -{Math.round(product.discountPercentage)}%
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: "0.5rem", flex: 1 }}>
        {/* Category tag */}
        <span className="badge badge-purple" style={{ alignSelf: "flex-start" }}>
          {product.category}
        </span>

        {/* Title */}
        <h3
          style={{
            fontSize: "0.95rem",
            fontWeight: 600,
            color: "var(--text)",
            margin: 0,
            lineHeight: 1.4,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical" as const,
            overflow: "hidden",
          }}
        >
          {product.title}
        </h3>

        {/* Rating stars */}
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <span style={{ color: "#f5a623", fontSize: "0.85rem" }}>
            {"★".repeat(stars)}{"☆".repeat(5 - stars)}
          </span>
          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
            ({product.rating.toFixed(1)})
          </span>
        </div>

        {/* Price row */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "8px",
            marginTop: "auto",
            paddingTop: "0.5rem",
          }}
        >
          <span
            style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--green)" }}
          >
            ${discountedPrice}
          </span>
          {product.discountPercentage > 0 && (
            <span
              style={{
                fontSize: "0.8rem",
                color: "var(--text-muted)",
                textDecoration: "line-through",
              }}
            >
              ${product.price}
            </span>
          )}
        </div>

        {/* Stock indicator */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.78rem" }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: product.stock > 10 ? "var(--green)" : product.stock > 0 ? "var(--orange)" : "var(--danger)",
              display: "inline-block",
              flexShrink: 0,
            }}
          />
          <span style={{ color: "var(--text-muted)" }}>
            {product.stock > 10
              ? "In Stock"
              : product.stock > 0
              ? `Only ${product.stock} left`
              : "Out of Stock"}
          </span>
        </div>
      </div>
    </div>
  );
}
