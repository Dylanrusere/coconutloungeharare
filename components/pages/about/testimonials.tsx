"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { Star } from "lucide-react"

const testimonials = [
    {
        id: 1,
        name: "Sarah M.",
        role: "Food Blogger",
        content: "Coconut Lounge isn't just a restaurant; it's an escape. The fusion of flavors in their signature dishes is unlike anything else in Harare.",
        rating: 5,
    },
    {
        id: 2,
        name: "David T.",
        role: "Regular Guest",
        content: "The vibe on RNB Saturdays is unmatched. Great music, beautiful crowd, and the service is always top-tier even when it's packed.",
        rating: 5,
    },
    {
        id: 3,
        name: "Michelle K.",
        role: "Event Planner",
        content: "I hosted my birthday here and the team went above and beyond. From the custom cocktail menu to the table settings, perfection.",
        rating: 5,
    },
]

export function Testimonials() {
    return (
        <section className="bg-background py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <ScrollReveal>
                    <div className="mb-16 text-center">
                        <h2 className="mb-4 font-serif text-4xl text-foreground md:text-5xl">
                            Word of Mouth.
                        </h2>
                        <div className="mx-auto h-1 w-24 bg-secondary" />
                    </div>
                </ScrollReveal>

                <div className="grid gap-8 md:grid-cols-3">
                    {testimonials.map((testimonial, i) => (
                        <ScrollReveal key={testimonial.id} delay={i * 0.1}>
                            <div className="flex h-full flex-col justify-between rounded-sm border border-border/30 bg-card/20 p-8 transition-colors hover:border-secondary/30 hover:bg-card/40">
                                <div className="mb-6 flex gap-1 text-secondary">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="h-4 w-4 fill-current" />
                                    ))}
                                </div>
                                <blockquote className="mb-8 text-lg leading-relaxed text-muted-foreground">
                                    &ldquo;{testimonial.content}&rdquo;
                                </blockquote>
                                <div>
                                    <div className="font-serif text-lg text-foreground">
                                        {testimonial.name}
                                    </div>
                                    <div className="text-sm text-secondary/80">
                                        {testimonial.role}
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
