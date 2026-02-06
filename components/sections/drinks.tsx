"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Plus } from "lucide-react"
import { ScrollReveal } from "../scroll-reveal"
import { useCart } from "../cart-context"

const cocktails = [
  {
    id: "c1",
    name: "The Coconut Ritual",
    description: "Aged rum, coconut cream, vanilla pod, toasted coconut rim — our signature, served in a frozen coconut shell.",
    price: 18,
    image: "/images/cocktail-1.jpg",
    tag: "Signature",
  },
  {
    id: "c2",
    name: "Harare Sunset",
    description: "Aperol, passion fruit, prosecco, elderflower — a golden pour that captures the city at dusk.",
    price: 15,
    image: "/images/cocktail-2.jpg",
    tag: "Popular",
  },
  {
    id: "c3",
    name: "Midnight Orchid",
    description: "Gin, butterfly pea flower, lychee, lime, edible orchid — a colour-changing spectacle.",
    price: 16,
    image: "/images/cocktail-1.jpg",
    tag: "",
  },
  {
    id: "c4",
    name: "Smoky Baobab",
    description: "Mezcal, baobab syrup, charred orange, smoked rosemary — African roots, modern soul.",
    price: 17,
    image: "/images/cocktail-2.jpg",
    tag: "New",
  },
]

const spiritsList = [
  { name: "Premium Whisky Selection", price: "from $12" },
  { name: "Craft Gin & Tonics", price: "from $10" },
  { name: "Fine Wine by the Glass", price: "from $10" },
  { name: "Champagne & Sparkling", price: "from $18" },
  { name: "Non-Alcoholic Mocktails", price: "from $8" },
]

export function DrinksSection() {
  const { addItem } = useCart()

  return (
    <section id="drinks" className="relative overflow-hidden py-24 lg:py-32">
      {/* Moody background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,hsl(35_60%_20%/0.15),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="mb-4 text-center text-sm tracking-[0.3em] text-secondary uppercase">
            The Bar
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="text-center font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl">
            <span className="text-balance">Drinks & Cocktails</span>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p className="mx-auto mt-4 max-w-lg text-center text-pretty text-muted-foreground">
            Every cocktail is a conversation. Our bartenders craft each pour with precision, 
            passion, and a story worth telling.
          </p>
        </ScrollReveal>

        {/* Cocktail Cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cocktails.map((drink, i) => (
            <ScrollReveal key={drink.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="group overflow-hidden rounded-sm border border-border/30 bg-card/50 backdrop-blur-sm transition-all duration-500 hover:border-secondary/30"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={drink.image || "/placeholder.svg"}
                    alt={drink.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  {drink.tag && (
                    <span className="absolute top-4 left-4 rounded-sm bg-secondary/90 px-2 py-1 text-[10px] tracking-wider text-secondary-foreground uppercase">
                      {drink.tag}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-lg text-foreground">{drink.name}</h3>
                    <span className="font-serif text-lg text-secondary">${drink.price}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{drink.description}</p>
                  <button
                    type="button"
                    onClick={() =>
                      addItem({ id: drink.id, name: drink.name, price: drink.price, category: "drinks" })
                    }
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-sm border border-border/50 py-2 text-xs tracking-widest text-muted-foreground uppercase transition-all duration-300 hover:border-secondary/50 hover:text-secondary"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add to Order
                  </button>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Spirits List */}
        <ScrollReveal delay={0.2}>
          <div className="mx-auto mt-20 max-w-2xl">
            <h3 className="mb-6 text-center font-serif text-2xl text-foreground">
              Spirits & More
            </h3>
            <div className="flex flex-col gap-3">
              {spiritsList.map((spirit) => (
                <div
                  key={spirit.name}
                  className="flex items-center justify-between border-b border-border/30 pb-3"
                >
                  <span className="text-sm text-foreground">{spirit.name}</span>
                  <span className="text-sm text-muted-foreground">{spirit.price}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
