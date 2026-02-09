"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

const bottles = [
    { name: "Hennessy VSOP", price: 150 },
    { name: "Dom Pérignon", price: 350 },
    { name: "Don Julio 1942", price: 400 },
    { name: "Glenfiddich 18yr", price: 180 },
    { name: "Moët & Chandon Nectar", price: 120 },
    { name: "Cîroc Vodka", price: 100 },
]

export function BottleService() {
    return (
        <section className="relative py-24 bg-zinc-900/30">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <ScrollReveal>
                            <h2 className="font-serif text-4xl text-foreground mb-6">
                                Bottle Service
                            </h2>
                        </ScrollReveal>
                        <ScrollReveal delay={0.1}>
                            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                                Elevate your night with our premium bottle service. Reserved seating,
                                personal host, and a curated selection of the world's finest spirits and champagnes.
                            </p>
                        </ScrollReveal>
                        <ScrollReveal delay={0.2}>
                            <button className="border border-secondary text-secondary px-8 py-3 rounded-sm uppercase tracking-widest text-sm hover:bg-secondary hover:text-secondary-foreground transition-all">
                                Book a Table
                            </button>
                        </ScrollReveal>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {bottles.map((bottle, index) => (
                            <ScrollReveal key={bottle.name} delay={0.2 + (index * 0.05)}>
                                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                                    <span className="font-serif text-lg text-foreground/90">{bottle.name}</span>
                                    <span className="text-secondary font-bold">${bottle.price}</span>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
