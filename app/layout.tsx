import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trang tử vi cổ học hàng đầu Việt Nam - TuVi.vn",
  description: "Bản dựng NextJS mô phỏng trải nghiệm TuVi.vn với các route, chuyên mục và công cụ chính."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
