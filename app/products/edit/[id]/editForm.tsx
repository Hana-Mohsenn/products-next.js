"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Product } from "../../type";
import styles from "./editForm.module.css";

export default function EditForm({ id }: { id: string }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const storedProducts: Product[] = JSON.parse(
      localStorage.getItem("products") || "[]",
    );

    const foundProduct = storedProducts.find((item) => item.id === Number(id));

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProduct(foundProduct || null);
  }, [id]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!product) return;

    const storedProducts: Product[] = JSON.parse(
      localStorage.getItem("products") || "[]",
    );

    const updatedProducts = storedProducts.map((item) =>
      item.id === product.id ? product : item,
    );

    localStorage.setItem("products", JSON.stringify(updatedProducts));

    setMessage("Product updated successfully!");
  }

  if (!product) {
    return <p>Product not found!</p>;
  }

  return (
    <section className={styles.container}>
      <h1 className={styles.title}>Edit Product</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="title">Product Title</label>
          <input
            type="text"
            id="title"
            value={product.title}
            onChange={(event) =>
              setProduct({ ...product, title: event.target.value })
            }
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="price">Price</label>
          <input
            type="number"
            id="price"
            value={product.price}
            onChange={(event) =>
              setProduct({
                ...product,
                price: Number(event.target.value),
              })
            }
            min="0"
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={product.description}
            onChange={(event) =>
              setProduct({ ...product, description: event.target.value })
            }
            required
          />
        </div>

        <button className={styles.button} type="submit">
          Save Changes
        </button>
      </form>

      {message && <p className={styles.message}>{message}</p>}
    </section>
  );
}
