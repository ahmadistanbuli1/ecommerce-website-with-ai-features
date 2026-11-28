import StoreLayout from "@/components/navbar/StoreLayout";

export default function SignInLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StoreLayout>{children}</StoreLayout>;
}
