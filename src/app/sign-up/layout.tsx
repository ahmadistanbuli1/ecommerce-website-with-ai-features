import StoreLayout from "@/components/navbar/StoreLayout";

export default function SignUpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StoreLayout>{children}</StoreLayout>;
}
