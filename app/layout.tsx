import type { Metadata } from "next";
import React from "react";
import "./globals.css";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google"

const instrumentSans = Instrument_Sans({ subsets: ['latin'], variable: '--font-sans' })
const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Indirex Router",
  description: "A professional network activity monitor and router data visualization dashboard.",
};

import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/ThemeProvider";
import { cn } from "@/lib/utils";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", instrumentSans.variable)}
    >
      <body className="antialiased" suppressHydrationWarning>
        <ThemeProvider defaultTheme="dark">
          {children}
          <Toaster richColors position="bottom-right" closeButton theme="dark" />
        </ThemeProvider>
      </body>
    </html>
  );
}
