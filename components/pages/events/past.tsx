"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import Image from "next/image"

const images = [
    "/images/event-past-1.jpg",
    "/images/event-past-2.jpg",
    "/images/event-past-3.jpg",
    "/images/event-past-4.jpg",
]

export function PastEvents() {
    return (
        <section className="relative py-16">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <ScrollReveal>
                    <h2 className="mb-8 font-serif text-2xl text-foreground text-center opacity-80">
                        Moments Past
                    </h2>
                </ScrollReveal>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((src, i) => (
                        <ScrollReveal key={i} delay={i * 0.05}>
                            <div className="relative aspect-square overflow-hidden rounded-sm opacity-60 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0">
                                <Image
                                    src={src}
                                    alt="Past event highlight"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
