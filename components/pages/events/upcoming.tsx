"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { Calendar } from "lucide-react"

const events = [
    {
        title: "Jazz & Wine Night",
        date: "Thu, 15 Feb",
        description: "Live saxophonist and curated wine pairings.",
        category: "Live Music"
    },
    {
        title: "Afro-Fusion Friday",
        date: "Fri, 16 Feb",
        description: "The best of local talent bringing the heat.",
        category: "DJ Set"
    },
    {
        title: "Sunday Soul Brunch",
        date: "Sun, 18 Feb",
        description: "Bottomless mimosas and soul food classics.",
        category: "Dining"
    }
]

export function UpcomingEvents() {
    return (
        <section className="relative py-16">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <ScrollReveal>
                    <h2 className="mb-12 font-serif text-3xl text-foreground">Upcoming</h2>
                </ScrollReveal>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {events.map((event, index) => (
                        <ScrollReveal key={event.title} delay={index * 0.1}>
                            <div className="group relative overflow-hidden rounded-sm border border-border/50 bg-card/20 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/30 hover:bg-card/40">
                                <div className="mb-4 flex items-center justify-between">
                                    <span className="text-xs font-bold tracking-wider text-secondary uppercase">
                                        {event.category}
                                    </span>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Calendar className="h-3 w-3" />
                                        <span className="text-xs">{event.date}</span>
                                    </div>
                                </div>

                                <h3 className="mb-2 font-serif text-xl text-foreground group-hover:text-secondary transition-colors">
                                    {event.title}
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    {event.description}
                                </p>

                                <div className="absolute inset-x-0 bottom-0 h-1 bg-secondary transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
