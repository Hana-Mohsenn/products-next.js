"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";

export default function AuthGuard({ children }: { children: ReactNode }) {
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
  }, []);

  if (authenticated === null) {
    return <p>Checking authentication...</p>;
  }

  if (!authenticated) {
    return (
      <section>
        <p>Please sign in to continue.</p>
        <Link href="/login">Sign In</Link>
      </section>
    );
  }

  return <>{children}</>;
}
