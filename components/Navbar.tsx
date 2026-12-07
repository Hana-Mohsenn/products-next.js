"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const [authenticated, setAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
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
  }, [pathname]);

  async function handleSignOut() {
    try {
      const response = await fetch("/api/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Failed to sign out");
      }

      setAuthenticated(false);
      router.refresh();
    } catch (error) {
      console.error("Sign out error:", error);
    }
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>Products App</div>

      <div className={styles.links}>
        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
        <Link href="/products/add">Add Product</Link>

        {authenticated === null ? (
          <span>Loading...</span>
        ) : authenticated ? (
          <button className={styles.authButton} onClick={handleSignOut}>
            Sign Out
          </button>
        ) : (
          <Link href="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}
