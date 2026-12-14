import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Properties in Bengaluru",
  description:
    "Explore residential and commercial properties for sale, rent and lease in Bengaluru with Gazelle Global Properties. Discover apartments, villas, houses, plots and commercial spaces.",

  alternates: {
    canonical: "/properties",
  },

  openGraph: {
    title: "Properties in Bengaluru | Gazelle Global Properties",
    description:
      "Discover properties for sale, rent and lease in Bengaluru with Gazelle Global Properties.",
    url: "/properties",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function PropertiesLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <>{children}</>;
}
