import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import "./globals.css";

const sourceSans3 = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "600", "700"],
  display: "swap"
});

export const metadata: Metadata = {
  title: {
    default: "Portfolio - Minh Thiện",
    template: "%s | Minh Thiện"
  },
  description:
    "Portfolio và blog của Minh Thiện: phát triển web, storytelling và sáng tạo nội dung."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={sourceSans3.className}>{children}</body>
    </html>
  );
}
