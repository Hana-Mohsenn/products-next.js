"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import styles from "./addProduct.module.css";
import AuthGuard from "@/components/AuthGuard";

export default function AddProductPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const newProduct = {
      title: String(formData.get("title")),
      price: Number(formData.get("price")),
      description: String(formData.get("description")),
    };

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch("https://dummyjson.com/products/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      if (!response.ok) {
        throw new Error("Failed to add product");
      }

      const data = await response.json();

      const savedProduct = {
        ...data,
        id: Date.now(),
        thumbnail: "",
      };

      const savedProducts = JSON.parse(
        localStorage.getItem("products") || "[]",
      );

      savedProducts.push(savedProduct);

      localStorage.setItem("products", JSON.stringify(savedProducts));

      setMessage("Product added successfully!");
      form.reset();
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthGuard>
      <section className={styles.container}>
        <h1 className={styles.title}>Add New Product</h1>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="title">Product Title</label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="Enter product title"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="price">Price</label>
            <input
              type="number"
              id="price"
              name="price"
              placeholder="Enter price"
              min="0"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="description">Product Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Enter product description"
              required
            />
          </div>

          <button className={styles.button} type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add Product"}
          </button>
        </form>

        {message && <p className={styles.message}>{message}</p>}
      </section>
    </AuthGuard>
  );
}
