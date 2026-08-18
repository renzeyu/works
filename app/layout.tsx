import type { Metadata, Viewport } from "next";
import "@fontsource-variable/jost/wght.css";
import "./globals.css";
import { SiteShell } from "./components/SiteShell";
import { absoluteSiteUrl, siteUrl } from "./lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Zeyu Ren - Motion Designer",
    template: "Zeyu Ren - %s",
  },
  description:
    "Award-winning animation director and motion designer shaping brand stories through motion.",
  applicationName: "Zeyu Ren Portfolio",
  authors: [{ name: "Zeyu Ren", url: siteUrl }],
  creator: "Zeyu Ren",
  openGraph: {
    type: "website",
    url: absoluteSiteUrl("/work/"),
    siteName: "Zeyu Ren",
    title: "Zeyu Ren - Motion Designer",
    description:
      "Selected motion design, animation direction, and product motion work.",
    images: [{ url: absoluteSiteUrl("/og.jpg"), width: 1916, height: 1080 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zeyu Ren - Motion Designer",
    description:
      "Selected motion design, animation direction, and product motion work.",
    images: [absoluteSiteUrl("/og.jpg")],
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
