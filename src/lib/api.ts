import { Product, ProductsResponse } from "@/types/product";

const BASE_URL = "https://dummyjson.com";

/**
 * Fetch a page of products from DummyJSON.
 * Called directly in Server Components — no API route needed.
 */
export async function fetchProducts(limit = 12): Promise<ProductsResponse> {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}`, {
    cache: "default",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<ProductsResponse>;
}

/**
 * Fetch a single product by id.
 */
export async function fetchProduct(id: number): Promise<Product> {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    next: { revalidate: 60 }, // ISR: revalidate every 60 s
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch product ${id}: ${res.status}`);
  }

  return res.json() as Promise<Product>;
}
