"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import Image from "next/image"
import { Calendar, Clock, MapPin } from "lucide-react"

export function FeaturedEvent() {
    return (
        <section className="relative py-16 lg:py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <ScrollReveal>
                    <div className="relative overflow-hidden rounded-sm border border-border/50 bg-card/30 backdrop-blur-sm lg:grid lg:grid-cols-2">
                        <div className="relative aspect-square lg:aspect-auto">
                            <Image
                                src="/images/event-rnb.jpg"
                                alt="RNB Saturdays"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent lg:hidden" />
                        </div>

                        <div className="flex flex-col justify-center p-8 lg:p-12">
                            <span className="mb-4 inline-block w-fit rounded-sm bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-wider text-secondary-foreground">
                                Featured Event
                            </span>
                            <h2 className="mb-4 font-serif text-4xl text-foreground lg:text-5xl">
                                R&B Saturdays
                            </h2>
                            <p className="mb-8 text-lg text-muted-foreground">
                                Immerse yourself in the smooth sounds of classic and contemporary R&B.
                                The perfect soundtrack for a sophisticated night out.
                            </p>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-center gap-3 text-sm text-foreground/80">
                                    <Calendar className="h-4 w-4 text-secondary" />
                                    <span>Every Saturday</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-foreground/80">
                                    <Clock className="h-4 w-4 text-secondary" />
                                    <span>8:00 PM - Late</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-foreground/80">
                                    <MapPin className="h-4 w-4 text-secondary" />
                                    <span>Main Lounge</span>
                                </div>
                            </div>

                            <button className="w-full sm:w-auto rounded-sm bg-white text-black px-8 py-3 text-sm font-bold uppercase tracking-wider hover:bg-secondary hover:text-secondary-foreground transition-all duration-300">
                                Book a Table
                            </button>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    )
}
