import type { Metadata } from "next";
import { Shippori_Mincho, Zen_Kaku_Gothic_New } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { siteContent } from "@/content";
import "./globals.css";

const headingFont = Shippori_Mincho({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600"]
});

const bodyFont = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "700"]
});

export const metadata: Metadata = {
  // Replace this placeholder with the deployed site URL.
  metadataBase: new URL("https://example.com"),
  title: siteContent.seo.title,
  description: siteContent.seo.description,
  openGraph: {
    title: siteContent.seo.title,
    description: siteContent.seo.socialDescription,
    type: "website",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Prazwal Sensei — Japanese made easy" }]
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.seo.title,
    description: siteContent.seo.socialDescription,
    images: ["/og-image.svg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${headingFont.variable} ${bodyFont.variable}`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
