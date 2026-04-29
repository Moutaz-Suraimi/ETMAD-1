import type { Metadata, Viewport } from "next";
import "../styles.css";

// Import Next.js specific font setup instead of using external link although string link works if properly handled
import { Tajawal } from "next/font/google";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800", "900"],
  display: "swap",
  variable: "--font-tajawal", // we can use this if needed, or just let it apply globally
});

export const metadata: Metadata = {
  title: "إعتماد للتعقيب والخدمات العامة",
  description: "A modern, premium Arabic website for a Saudi services platform, offering government services efficiently.",
  twitter: {
    card: "summary_large_image",
    title: "إعتماد للتعقيب والخدمات العامة",
    description: "A modern, premium Arabic website for a Saudi services platform, offering government services efficiently.",
  },
  openGraph: {
    title: "إعتماد للتعقيب والخدمات العامة",
    description: "A modern, premium Arabic website for a Saudi services platform, offering government services efficiently.",
  },
  icons: {
    icon: "/logo.jpg", // make sure logo.jpg is in the `public` folder
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={tajawal.className} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
