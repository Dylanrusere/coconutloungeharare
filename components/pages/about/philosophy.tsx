"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { Utensils, Music, Users, Sparkles } from "lucide-react"

const pillars = [
    {
        icon: Utensils,
        title: "Food",
        description: "Culinary artistry that blends local heritage with global finesse.",
    },
    {
        icon: Music,
        title: "Music",
        description: "The heartbeat of the lounge. Curated sounds for every mood.",
    },
    {
        icon: Users,
        title: "Community",
        description: "A vibrant collective of tastemakers and creatives.",
    },
    {
        icon: Sparkles,
        title: "Energy",
        description: "An electric atmosphere that evolves from sunset to late night.",
    },
]

export function PhilosophySection() {
    return (
        <section className="relative bg-muted/30 py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mb-16 text-center">
                    <ScrollReveal>
                        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
                            Our Philosophy
                        </h2>
                    </ScrollReveal>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {pillars.map((pillar, index) => (
                        <ScrollReveal key={pillar.title} delay={index * 0.1}>
                            <div className="group relative overflow-hidden rounded-sm bg-background p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-secondary/5">
                                <div className="mb-6 flex justify-center">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10 text-secondary transition-colors group-hover:bg-secondary group-hover:text-secondary-foreground">
                                        <pillar.icon className="h-6 w-6" />
                                    </div>
                                </div>
                                <h3 className="mb-3 font-serif text-xl text-foreground">{pillar.title}</h3>
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    {pillar.description}
                                </p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
