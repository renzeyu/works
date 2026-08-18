import type { Metadata } from "next";
import { PortfolioGrid } from "../components/PortfolioGrid";
import { absoluteSiteUrl } from "../lib/site";

export const metadata: Metadata = {
  title: "Motion Design Portfolio",
  alternates: { canonical: absoluteSiteUrl("/work/") },
  openGraph: {
    type: "website",
    url: absoluteSiteUrl("/work/"),
    siteName: "Zeyu Ren",
    title: "Zeyu Ren - Motion Design Portfolio",
    description: "Selected motion design, animation direction, and product motion work.",
    images: [{ url: absoluteSiteUrl("/og.jpg"), width: 1916, height: 1080 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zeyu Ren - Motion Design Portfolio",
    description: "Selected motion design, animation direction, and product motion work.",
    images: [absoluteSiteUrl("/og.jpg")],
  },
};

export default function WorkPage() {
  return <PortfolioGrid />;
}
