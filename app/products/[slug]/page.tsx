import { Suspense } from "react";
import ProductsDetails from "./productsDetails";

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <ProductsDetails slug={slug} />;
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading product...</p>}>
      <ProductContent params={params} />
    </Suspense>
  );
}
