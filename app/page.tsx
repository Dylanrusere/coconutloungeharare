"use client"

import { HeroSection } from "@/components/sections/hero"
import { AboutSection } from "@/components/sections/about"
import { MenuSection } from "@/components/sections/menu"
import { DrinksSection } from "@/components/sections/drinks"
// import { EventsSection } from "@/components/sections/events"
import { GallerySection } from "@/components/sections/gallery"
import { ReservationsSection } from "@/components/sections/reservations"
import { ContactSection } from "@/components/sections/contact"

export default function Page() {
    return (
        <main>
            <HeroSection />
            <AboutSection />
            <MenuSection />
            <DrinksSection />
            {/* <EventsSection /> */}
            <GallerySection />
            <ReservationsSection />
            <ContactSection />
        </main>
    )
}