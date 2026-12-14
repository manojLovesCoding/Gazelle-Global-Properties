import type { ReactNode } from "react";

import PublicHeader from "@/components/layout/PublicHeader";
import PublicFooter from "@/components/layout/PublicFooter";

export default function PublicLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5EF]">
      <PublicHeader />

      <div className="flex-1">{children}</div>

      <PublicFooter />
    </div>
  );
}
