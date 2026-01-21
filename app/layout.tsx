import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LG Marine | Premium JetCar",
  description: "LG Marine - Premium JetCar deneyimi. Lüks ve performansın mükemmel birleşimi.",
  keywords: "LG Marine, JetCar, deniz araçları, lüks tekneler, premium marine",
  authors: [{ name: "LG Marine" }],
  icons: {
    icon: "/images/LG.webp",
    apple: "/images/LG.webp",
  },
  openGraph: {
    title: "LG Marine | Premium JetCar",
    description: "LG Marine - Premium JetCar deneyimi",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
