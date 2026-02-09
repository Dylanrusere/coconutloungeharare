"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

export function MixologySection() {
    return (
        <section className="relative py-24">
            <div className="mx-auto max-w-4xl px-6 text-center">
                <ScrollReveal>
                    <h2 className="font-serif text-3xl text-foreground mb-6">The Art of Mixology</h2>
                </ScrollReveal>
                <ScrollReveal delay={0.1}>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        Our bartenders are storytellers. Each cocktail is a chapter, crafted with precision and
                        flair. We source fresh, local ingredients and combine them with premium spirits to
                        create drinks that are as visually stunning as they are delicious.
                    </p>
                </ScrollReveal>
            </div>
        </section>
    )
}
