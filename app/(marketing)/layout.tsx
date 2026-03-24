import { MarketingNavbar } from "@/components/layout/MarketingNavbar";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#FDFDFF]">
      <MarketingNavbar />
      <div>{children}</div>
    </div>
  );
}
