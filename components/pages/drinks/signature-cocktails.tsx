"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import Image from "next/image"

const cocktails = [
    {
        name: "Coconut Old Fashioned",
        description: "Coconut-fat washed bourbon, toasted coconut syrup, angostura bitters.",
        image: "/images/cocktail-1.jpg",
        price: 12
    },
    {
        name: "Harare Sunset",
        description: "Gin, passion fruit, lemon, sparkling rose, rosemary sprig.",
        image: "/images/cocktail-2.jpg",
        price: 10
    },
    {
        name: "Espresso Martini",
        description: "Vodka, fresh espresso, Kahlua, vanilla bean essence.",
        image: "/images/cocktail-3.jpg",
        price: 11
    },
    {
        name: "Spicy Mango Margarita",
        description: "Tequila, jalapeño infusion, mango puree, lime, tajin rim.",
        image: "/images/cocktail-4.jpg",
        price: 12
    },
]

export function SignatureCocktails() {
    return (
        <section className="relative py-24 bg-background">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mb-16">
                    <ScrollReveal>
                        <h2 className="font-serif text-3xl text-foreground md:text-4xl text-center">
                            Signature Cocktails
                        </h2>
                    </ScrollReveal>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {cocktails.map((drink, index) => (
                        <ScrollReveal key={drink.name} delay={index * 0.1}>
                            <div className="group relative">
                                <div className="aspect-[3/4] overflow-hidden rounded-sm bg-muted/20 mb-6">
                                    <div
                                        className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                        style={{ backgroundImage: `url(${drink.image})` }}
                                    />
                                </div>
                                <h3 className="font-serif text-xl text-foreground text-center mb-2">{drink.name}</h3>
                                <p className="text-sm text-center text-muted-foreground leading-relaxed px-4">
                                    {drink.description}
                                </p>
                                <p className="mt-2 text-center text-secondary font-serif">${drink.price}</p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
