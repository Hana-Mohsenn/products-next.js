"use client";

import { useEffect, useState } from "react";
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
  const [savedProducts, setSavedProducts] = useState<Product[]>([]);
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const storedProducts = localStorage.getItem("products");

    if (storedProducts) {
      try {
        const saved = JSON.parse(storedProducts) as Product[];

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSavedProducts(saved);
      } catch (error) {
        console.error("Failed to parse saved products:", error);
      }
    }

    async function checkAuth() {
      try {
        const response = await fetch("/api/login", {
          cache: "no-store",
        });

        const data = await response.json();
        setAuthenticated(data.authenticated === true);
      } catch (error) {
        console.error("Authentication check failed:", error);
        setAuthenticated(false);
      }
    }

    checkAuth();
  }, []);

  function handleDelete(id: number) {
    if (!authenticated) {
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
                  {authenticated === null ? (
                    <p>Checking authentication...</p>
                  ) : authenticated ? (
                    <>
                      <Link
                        className={styles.editButton}
                        href={`/products/edit/${product.id}`}
                      >
                        Edit
                      </Link>

                      <button
                        className={styles.deleteButton}
                        onClick={() => handleDelete(product.id)}
                      >
                        Delete
                      </button>
                    </>
                  ) : (
                    <Link href="/login?next=/products">
                      Sign In to manage products
                    </Link>
                  )}
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
