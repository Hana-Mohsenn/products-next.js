"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Product } from "../type";
import styles from "./productsDetails.module.css";

function createSlug(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function ProductsDetails({ slug }: { slug: string }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getProduct() {
      try {
        setLoading(true);
        setError("");

        const storedProducts: Product[] = JSON.parse(
          localStorage.getItem("products") || "[]",
        );

        const savedProduct = storedProducts.find(
          (item) => createSlug(item.title) === slug,
        );

        if (savedProduct) {
          setProduct(savedProduct);
          return;
        }

        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        const foundProduct: Product | undefined = data.products.find(
          (item: Product) => createSlug(item.title) === slug,
        );

        if (!foundProduct) {
          throw new Error("Product not found");
        }

        setProduct(foundProduct);
      } catch (error) {
        console.error(error);
        setError("Failed to load product. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    getProduct();
  }, [slug]);

  if (loading) {
    return <p>Loading product...</p>;
  }

  if (error || !product) {
    return <p>{error || "Product not found!"}</p>;
  }

  return (
    <section className={styles.container}>
      {product.thumbnail && (
        <Image
          className={styles.image}
          src={product.thumbnail}
          alt={product.title}
          width={350}
          height={300}
        />
      )}

      <div className={styles.info}>
        <h1>{product.title}</h1>

        <p className={styles.price}>${product.price}</p>

        <p className={styles.description}>{product.description}</p>

        <p className={styles.id}>Product ID: {product.id}</p>
      </div>
    </section>
  );
}
