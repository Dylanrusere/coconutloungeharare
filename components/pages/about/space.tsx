"use client"

import Image from "next/image"
import { ScrollReveal } from "@/components/scroll-reveal"

export function TheSpaceSection() {
    return (
        <section className="relative py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                    <ScrollReveal>
                        <div className="relative aspect-video overflow-hidden rounded-sm lg:aspect-square">
                            <Image
                                src="/images/hero.jpg" // Placeholder path
                                alt="Interior ambiance"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </ScrollReveal>

                    <div>
                        <ScrollReveal delay={0.1}>
                            <h2 className="mb-6 font-serif text-3xl text-foreground md:text-4xl">
                                The Space
                            </h2>
                        </ScrollReveal>
                        <ScrollReveal delay={0.2}>
                            <p className="text-lg leading-relaxed text-muted-foreground">
                                Designed to be both intimate and expansive, Coconut Lounge features distinct zones
                                for every mood. The open-air deck captures the evening breeze, while our
                                interior lounge offers plush seating for deep conversation.
                            </p>
                            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                                Warm lighting, natural textures, and verdant greenery create a sensory experience
                                that feels worlds away from the ordinary.
                            </p>
                        </ScrollReveal>
                    </div>
                </div>
            </div>
        </section>
    )
}
