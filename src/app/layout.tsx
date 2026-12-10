import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Resyin | Frontend Developer",
  description: "Portfolio of Resyin, a Frontend Web Developer.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={cn("dark scroll-smooth", "font-sans", inter.variable)}>
      <body className={`${plusJakartaSans.className} bg-[#0c0d0f] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}