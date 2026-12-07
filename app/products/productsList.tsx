"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "./type";
import styles from "./productsList.module.css";

function createSlug(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function ProductsList({ products }: { products: Product[] }) {
  const router = useRouter();

  const [savedProducts, setSavedProducts] = useState<Product[]>([]);

  useEffect(() => {
    const storedProducts = localStorage.getItem("products");

    if (storedProducts) {
      const saved = JSON.parse(storedProducts) as Product[];

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSavedProducts(saved);
    }
  }, []);

  async function handleDelete(id: number) {
    const response = await fetch("/api/session");

    const data = await response.json();

    if (!data.authenticated) {
      router.push("/login?next=/products");
      return;
    }
    const updatedProducts = savedProducts.filter(
      (product) => product.id !== id,
    );

    setSavedProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
  }

  const allProducts = [...products, ...savedProducts];

  return (
    <div className={styles.productsGrid}>
      {allProducts.map((product) => {
        const isSaved = savedProducts.some(
          (savedProduct) => savedProduct.id === product.id,
        );

        const slug = createSlug(product.title);

        return (
          <article className={styles.productCard} key={product.id}>
            {product.thumbnail && (
              <Image
                className={styles.productImage}
                src={product.thumbnail}
                alt={product.title}
                width={250}
                height={180}
              />
            )}

            <div className={styles.productInfo}>
              <Link href={`/products/${slug}`}>
                <h2>{product.title}</h2>
              </Link>

              <p className={styles.price}>${product.price}</p>

              {isSaved && (
                <div className={styles.actions}>
                  <Link
                    className={styles.editButton}
                    href={`/login?next=/products/edit/${product.id}`}
                  >
                    Edit
                  </Link>

                  <button
                    className={styles.deleteButton}
                    onClick={() => handleDelete(product.id)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
