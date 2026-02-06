"use client"

import { CartProvider } from "@/components/cart-context"
import { CartDrawer } from "@/components/cart-drawer"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/sections/hero"
import { AboutSection } from "@/components/sections/about"
import { MenuSection } from "@/components/sections/menu"
import { DrinksSection } from "@/components/sections/drinks"
import { EventsSection } from "@/components/sections/events"
import { GallerySection } from "@/components/sections/gallery"
import { ReservationsSection } from "@/components/sections/reservations"
import { ContactSection } from "@/components/sections/contact"
import { FooterSection } from "@/components/sections/footer"

export default function Page() {
  return (
    <CartProvider>
      <Navbar />
      <CartDrawer />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <DrinksSection />
        <EventsSection />
        <GallerySection />
        <ReservationsSection />
        <ContactSection />
      </main>
      <FooterSection />
    </CartProvider>
  )
}
