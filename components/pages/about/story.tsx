"use client"

import Image from "next/image"
import { ScrollReveal } from "@/components/scroll-reveal"

export function StorySection() {
    return (
        <section className="relative py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                    <div>
                        <ScrollReveal>
                            <h2 className="mb-8 font-serif text-4xl text-foreground md:text-5xl">
                                Our Story
                            </h2>
                        </ScrollReveal>
                        <ScrollReveal delay={0.1}>
                            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                                <p>
                                    Coconut Lounge began with a vision to redefine Harare's social landscape.
                                    We wanted to create a space that felt like an escape—a place where the
                                    tropical warmth of the islands meets the sophisticated pulse of the city.
                                </p>
                                <p>
                                    What started as an idea for a premium lounge evolved into a complete lifestyle
                                    destination. Every corner of our space, from the curated playlists to the
                                    bespoke cocktails, is designed to evoke a feeling of effortless luxury.
                                </p>
                                <p>
                                    This isn't just about dining or drinking; it's about connection. It's about
                                    moments that linger long after the night ends.
                                </p>
                            </div>
                        </ScrollReveal>
                    </div>

                    <ScrollReveal direction="right" delay={0.2}>
                        <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
                            <Image
                                src="/images/story.jpg"
                                alt="The founders vision"
                                fill
                                className="object-cover transition-transform duration-700 hover:scale-105"
                            />
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    )
}
