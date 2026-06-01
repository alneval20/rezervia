import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rezervia | Kiralık Ev ve Rezervasyon Yönetimi",
  description:
    "Kiralık ev portföyleri için çakışma önleyen merkezi rezervasyon yönetimi ve premium web sitesi.",
  keywords: [
    "kiralık ev yönetimi",
    "rezervasyon takvimi",
    "villa kiralama",
    "Airbnb yönetimi",
    "Booking yönetimi"
  ],
  openGraph: {
    title: "Rezervia | Rezervasyon Yönetimi",
    description:
      "Airbnb, Booking ve web sitesi rezervasyonlarını tek panelden yönetin.",
    locale: "tr_TR",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
