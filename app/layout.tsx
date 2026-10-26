import type { Metadata, Viewport } from "next";
import { DM_Mono, Manrope } from "next/font/google";
import DevTools from "@/components/DevTools";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Favour Emmanuel | Web Designer & Developer",
  description:
    "Favour Emmanuel designs and builds websites that make your message clear and the next step easy.",
  icons: { icon: "/assets/images/bio.jpg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${dmMono.variable}`}>
        {children}
        <DevTools />
      </body>
    </html>
  );
}