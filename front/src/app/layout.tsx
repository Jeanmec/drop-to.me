import "@/styles/globals.css";

import clsx from "clsx";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Poppins } from "next/font/google";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  description:
    "Transfer files via secure, encrypted transfer. Free, unlimited size, no logs.",
  keywords:
    "encrypted transfer, file transfer, secure sharing, fast transfer, free, unlimited",
};

export const viewport: Viewport = {
  themeColor: "#060b16",
  viewportFit: "cover",
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={clsx(poppins.variable, jakarta.variable)}>
      <body>{children}</body>
    </html>
  );
}
