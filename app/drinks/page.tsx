"use client"

import { DrinksHero } from "@/components/pages/drinks/hero"
import { SignatureCocktails } from "@/components/pages/drinks/signature-cocktails"
import { BottleService } from "@/components/pages/drinks/bottle-service"
import { MixologySection } from "@/components/pages/drinks/mixology"

export default function DrinksPage() {
    return (
        <main>
            <DrinksHero />
            <SignatureCocktails />
            <BottleService />
            <MixologySection />
        </main>
    )
}
