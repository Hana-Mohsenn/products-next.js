import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

type LoginPageProps = {
  searchParams: Promise<{ next?: string }>;
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <main
      style={{ display: "flex", justifyContent: "center", padding: "50px" }}
    >
      <Suspense fallback={<p>Loading login page...</p>}>
        <LoginContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function LoginContent({ searchParams }: LoginPageProps) {
  const { next } = await searchParams;

  return <LoginForm nextPath={next || "/products"} />;
}
