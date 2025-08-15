import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cabinFont } from "./ui/fonts";
import { Providers } from "./src/app/providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CIVE Web App",
  description: "Control de Inventario y Ventas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-lt-installed="true">
      <body style={cabinFont.style}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
