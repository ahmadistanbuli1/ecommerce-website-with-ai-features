import StoreLayout from "@/components/navbar/StoreLayout";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StoreLayout>{children}</StoreLayout>;
}
