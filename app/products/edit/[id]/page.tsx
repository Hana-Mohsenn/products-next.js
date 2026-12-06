import { Suspense } from "react";
import EditForm from "./editForm";

async function EditProductContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <EditForm id={id} />;
}

export default function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading edit form...</p>}>
      <EditProductContent params={params} />
    </Suspense>
  );
}
