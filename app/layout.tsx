import type { Metadata } from "next";
import { DM_Serif_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  weight: "400",
  variable: "--font-dm-serif",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kennedy Roofing & Co Ltd | Trusted Roofers in Manchester",
  description:
    "Professional roofing services across Manchester and Greater Manchester. Roof repairs, new roofs, flat roofing, emergency repairs, chimney work and more. Free quotes, fully insured. Call 0161 456 7890.",
  keywords:
    "roofers Manchester, roof repairs Manchester, emergency roof repairs Manchester, flat roofing Manchester, new roofs Greater Manchester, chimney repairs Manchester",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body
        className={`${dmSerif.variable} ${plusJakarta.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
