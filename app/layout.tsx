import type { Metadata } from "next";
import { Courier_Prime, Gaegu, Nanum_Pen_Script } from "next/font/google";
import "./globals.css";

const gaegu = Gaegu({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-hand", display: "swap" });
const pen = Nanum_Pen_Script({ weight: "400", subsets: ["latin"], variable: "--font-pen", display: "swap" });
const type = Courier_Prime({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-type", display: "swap" });

export const metadata: Metadata = {
  title: "gyalmu sherpa — brand designer",
  description: "Brand designer picking every fig off the tree, one by one.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gaegu.variable} ${pen.variable} ${type.variable}`}>
      <body>{children}</body>
    </html>
  );
}
