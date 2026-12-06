import Link from "next/link";

export default function HomePage() {
  return (
    <section className="home-page">
      <h1>Welcome to Products App</h1>
      <p>Browse products and manage your own products.</p>
      <Link href="/products">Explore Products</Link>
    </section>
  );
}
