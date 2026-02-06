import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Coconut Lounge Harare | Premium Lifestyle Lounge & Restaurant",
  description:
    "Good food, good music, good vibes. Coconut Lounge is Harare's premier lifestyle destination — where tropical luxury meets night energy.",
}

export const viewport: Viewport = {
  themeColor: "#142a1e",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased grain-overlay">{children}</body>
    </html>
  )
}
