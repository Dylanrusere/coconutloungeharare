import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { CartProvider } from "@/components/cart-context"
import { Navbar } from "@/components/navbar"
import { CartDrawer } from "@/components/cart-drawer"
import { FooterSection } from "@/components/sections/footer"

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
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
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
      <body className="font-sans antialiased grain-overlay">
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <div className="flex min-h-screen flex-col">
            <div className="flex-1">{children}</div>
            <FooterSection />
          </div>
        </CartProvider>
      </body>
    </html>
  )
}
