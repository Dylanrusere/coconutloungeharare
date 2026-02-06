"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Plus } from "lucide-react"
import { ScrollReveal } from "../scroll-reveal"
import { useCart } from "../cart-context"

const categories = ["Starters", "Mains", "Pasta", "Grills", "Desserts"] as const

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: (typeof categories)[number]
  tag?: string
}

const menuItems: MenuItem[] = [
  // Starters
  { id: "s1", name: "Coconut Prawn Tempura", description: "Crispy tiger prawns, coconut flakes, sweet chilli reduction", price: 14, category: "Starters" },
  { id: "s2", name: "Smoked Aubergine Dip", description: "Charred aubergine, tahini, pomegranate, warm flatbread", price: 10, category: "Starters" },
  { id: "s3", name: "Beef Carpaccio", description: "Thinly sliced fillet, truffle oil, rocket, aged parmesan", price: 16, category: "Starters" },
  { id: "s4", name: "Grilled Halloumi", description: "Honey-glazed halloumi, roasted peppers, micro herbs", price: 12, category: "Starters" },
  // Mains
  { id: "m1", name: "Pan-Seared Salmon", description: "Atlantic salmon, saffron risotto, asparagus, dill cream", price: 28, category: "Mains" },
  { id: "m2", name: "Lamb Shank Tagine", description: "Slow-braised lamb, apricot, cinnamon, herbed couscous", price: 26, category: "Mains" },
  { id: "m3", name: "Chicken Supreme", description: "Free-range chicken, wild mushroom sauce, truffle mash", price: 22, category: "Mains" },
  // Pasta
  { id: "p1", name: "Lobster Linguine", description: "Fresh lobster tail, cherry tomato, white wine, basil", price: 32, category: "Pasta", tag: "Chef's Pick" },
  { id: "p2", name: "Truffle Pappardelle", description: "Handmade pasta, black truffle cream, parmesan crisp", price: 24, category: "Pasta" },
  { id: "p3", name: "Prawn Aglio e Olio", description: "Tiger prawns, garlic, chilli flakes, olive oil, linguine", price: 22, category: "Pasta" },
  // Grills
  { id: "g1", name: "Ribeye 300g", description: "Dry-aged 28 days, herb butter, hand-cut chips, pepper sauce", price: 38, category: "Grills" },
  { id: "g2", name: "Fillet 250g", description: "Prime cut, roasted bone marrow, seasonal vegetables", price: 42, category: "Grills", tag: "Premium" },
  { id: "g3", name: "Spatchcock Chicken", description: "Peri-peri marinade, charred corn, chimichurri", price: 24, category: "Grills" },
  // Desserts
  { id: "d1", name: "Dark Chocolate Fondant", description: "Molten centre, vanilla bean ice cream, gold leaf", price: 14, category: "Desserts" },
  { id: "d2", name: "Coconut Panna Cotta", description: "Passion fruit coulis, toasted coconut, mango sorbet", price: 12, category: "Desserts" },
]

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("Starters")
  const { addItem } = useCart()
  const filtered = menuItems.filter((item) => item.category === activeCategory)

  return (
    <section id="menu" className="relative py-24 lg:py-32">
      {/* Background subtle pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(155_40%_12%/0.3),transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="mb-4 text-center text-sm tracking-[0.3em] text-secondary uppercase">
            Culinary Experience
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="text-center font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl">
            <span className="text-balance">The Menu</span>
          </h2>
        </ScrollReveal>

        {/* Pasta Wednesday Banner */}
        <ScrollReveal delay={0.2}>
          <div className="mx-auto mt-8 max-w-md rounded-sm border border-secondary/20 bg-secondary/5 px-6 py-3 text-center backdrop-blur-sm">
            <p className="text-sm tracking-wider text-secondary">
              Pasta Wednesday — <span className="font-bold">50% Off</span> all pasta dishes
            </p>
          </div>
        </ScrollReveal>

        {/* Category Tabs */}
        <ScrollReveal delay={0.3}>
          <div className="mt-12 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-sm px-5 py-2 text-xs tracking-[0.15em] uppercase transition-all duration-300 ${
                  activeCategory === cat
                    ? "border border-secondary/40 bg-secondary/10 text-secondary"
                    : "border border-border/30 text-muted-foreground hover:border-border hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Featured Image + Menu Items */}
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_2fr]">
          <ScrollReveal direction="left">
            <div className="relative hidden aspect-[3/4] overflow-hidden rounded-sm lg:block">
              <Image
                src="/images/food-1.jpg"
                alt="Signature dish at Coconut Lounge"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-xs tracking-[0.2em] text-secondary uppercase">Featured</p>
                <p className="mt-1 font-serif text-2xl text-foreground">Lobster Linguine</p>
                <p className="mt-1 text-sm text-muted-foreground">Our signature pasta, crafted with passion</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Menu Items */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-1"
              >
                {filtered.map((item) => (
                  <div
                    key={item.id}
                    className="group flex items-start justify-between gap-4 rounded-sm border border-transparent px-4 py-5 transition-all duration-300 hover:border-border/50 hover:bg-card/50"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-serif text-lg text-foreground">{item.name}</h3>
                        {item.tag && (
                          <span className="rounded-sm bg-secondary/10 px-2 py-0.5 text-[10px] tracking-wider text-secondary uppercase">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-serif text-lg text-secondary">${item.price}</span>
                      <button
                        type="button"
                        onClick={() => addItem({ id: item.id, name: item.name, price: item.price, category: "food" })}
                        className="flex h-8 w-8 items-center justify-center rounded-sm border border-border/50 text-muted-foreground transition-all duration-300 hover:border-secondary/50 hover:text-secondary"
                        aria-label={`Add ${item.name} to cart`}
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
