"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import Image from "next/image"

const team = [
    {
        id: 1,
        name: "Tinashe M.",
        role: "Head Chef",
        image: "/images/about.jpg", // Placeholder
    },
    {
        id: 2,
        name: "Blessing K.",
        role: "Lead Mixologist",
        image: "/images/about.jpg", // Placeholder
    },
    {
        id: 3,
        name: "Anesu R.",
        role: "General Manager",
        image: "/images/about.jpg", // Placeholder
    },
]

export function Team() {
    return (
        <section className="relative overflow-hidden bg-[#0a0a0a] py-24 text-white">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-secondary/20 via-transparent to-transparent" />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                <ScrollReveal>
                    <div className="mb-16 flex flex-col items-center text-center">
                        <span className="mb-4 text-xs font-bold tracking-[0.2em] text-secondary uppercase">
                            The Visionaries
                        </span>
                        <h2 className="font-serif text-4xl md:text-5xl">
                            Meet the Creators.
                        </h2>
                    </div>
                </ScrollReveal>

                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
                    {team.map((member, i) => (
                        <ScrollReveal key={member.id} delay={i * 0.1}>
                            <div className="group relative aspect-[3/4] overflow-hidden rounded-sm bg-neutral-900">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60" />

                                <div className="absolute bottom-0 left-0 right-0 p-8 transform transition-transform duration-300 translate-y-2 group-hover:translate-y-0">
                                    <div className="mb-1 h-0.5 w-12 bg-secondary opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:w-16" />
                                    <h3 className="font-serif text-2xl text-white">{member.name}</h3>
                                    <p className="text-sm font-medium tracking-wider text-secondary uppercase">
                                        {member.role}
                                    </p>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
