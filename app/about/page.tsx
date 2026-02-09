"use client"

import { AboutHero } from "@/components/pages/about/hero"
import { StorySection } from "@/components/pages/about/story"
import { PhilosophySection } from "@/components/pages/about/philosophy"
import { TheSpaceSection } from "@/components/pages/about/space"
import { Team } from "@/components/pages/about/team"
import { Testimonials } from "@/components/pages/about/testimonials"
import { AboutCTA } from "@/components/pages/about/cta"

export default function AboutPage() {
    return (
        <main>
            <AboutHero />
            <StorySection />
            <PhilosophySection />
            <TheSpaceSection />
            <Team />
            <Testimonials />
            <AboutCTA />
        </main>
    )
}
