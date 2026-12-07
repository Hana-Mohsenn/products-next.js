import { Suspense } from "react";
import EditForm from "./editForm";
import AuthGuard from "@/components/AuthGuard";

async function EditProductContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <AuthGuard>
      <EditForm id={id} />
    </AuthGuard>
  );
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
