import StoreLayout from "@/components/navbar/StoreLayout";

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StoreLayout>{children}</StoreLayout>;
}
