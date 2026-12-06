import { Suspense } from "react";
import type { Product } from "./type";
import ProductsList from "./productsList";

async function getProducts(): Promise<Product[]> {
  try {
    const response = await fetch("https://dummyjson.com/products", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await response.json();
    return data.products;
  } catch (error) {
    console.error("Products API Error:", error);
    return [];
  }
}

async function ProductsContent() {
  const products = await getProducts();

  return (
    <>
      {products.length === 0 ? (
        <p>Could not load products. Check your internet connection.</p>
      ) : (
        <ProductsList products={products} />
      )}
    </>
  );
}

export default function ProductsPage() {
  return (
    <>
      <h1>Products</h1>

      <Suspense fallback={<p>Loading products...</p>}>
        <ProductsContent />
      </Suspense>
    </>
  );
}
