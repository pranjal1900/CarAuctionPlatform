import type { Metadata } from "next";
import { Inter, Roboto } from "next/font/google";
import localFont from "next/font/local";

import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Providers from "@/components/providers";

const roboto = Roboto({
  weight: ["300", "400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

const inter = Inter({
  weight: ["300", "400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-inter",
});

const neulis = localFont({
  src: [
    {
      path: "./../fonts/Neulis-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./../fonts/Neulis-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./../fonts/Neulis-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./../fonts/Neulis-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-neulis",
});

export const metadata: Metadata = {
  title: "Car Auction Platform | Buy & Sell Cars at Auction",
  description: "Connect with 500+ buyers and sellers. List your car for auction and get the best price within 24 hours. Safe, simple, and transparent car auctions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.variable} ${inter.variable} ${neulis.variable} dark:bg-[#0d1224] dark:text-[rgb(var(--foreground-rgb))] bg-white antialiased text-black `}
      >
        <Providers >{children}</Providers>
        <Toaster />
      </body>
    </html>
  );
}
