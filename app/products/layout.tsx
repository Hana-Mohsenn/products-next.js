export default function ProductsLayout({
  children,
  auth,
}: {
  children: React.ReactNode;
  auth: React.ReactNode;
}) {
  return (
    <>
      {children}
      {auth}
    </>
  );
}
