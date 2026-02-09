"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Plus, Flame, Star, Wheat } from "lucide-react"
import { useCart } from "@/components/cart-context"
import { ScrollReveal } from "@/components/scroll-reveal"

const categories = [
    { id: "starters", label: "Starters", icon: Star },
    { id: "mains", label: "Mains", icon: Flame },
    { id: "pasta", label: "Pasta", icon: Wheat },
    { id: "grills", label: "Grills", icon: Flame },
]

// Re-using data structure with potentially more details
const menuItems = [
    // Starters
    { id: "s1", name: "Coconut Prawn Tempura", description: "Crispy tiger prawns, coconut flakes, sweet chilli reduction", price: 14, category: "starters", image: "/images/food-1.jpg" },
    { id: "s2", name: "Smoked Aubergine Dip", description: "Charred aubergine, tahini, pomegranate, warm flatbread", price: 10, category: "starters" },
    { id: "s3", name: "Beef Carpaccio", description: "Thinly sliced fillet, truffle oil, rocket, aged parmesan", price: 16, category: "starters" },

    // Mains
    { id: "m1", name: "Pan-Seared Salmon", description: "Atlantic salmon, saffron risotto, asparagus, dill cream", price: 28, category: "mains" },
    { id: "m2", name: "Lamb Shank Tagine", description: "Slow-braised lamb, apricot, cinnamon, herbed couscous", price: 26, category: "mains" },

    // Pasta
    { id: "p1", name: "Lobster Linguine", description: "Fresh lobster tail, cherry tomato, white wine, basil", price: 32, category: "pasta", tag: "Chef's Pick" },
    { id: "p2", name: "Truffle Pappardelle", description: "Handmade pasta, black truffle cream, parmesan crisp", price: 24, category: "pasta" },

    // Grills
    { id: "g1", name: "Ribeye 300g", description: "Dry-aged 28 days, herb butter, hand-cut chips, pepper sauce", price: 38, category: "grills" },
    { id: "g2", name: "Fillet 250g", description: "Prime cut, roasted bone marrow, seasonal vegetables", price: 42, category: "grills", tag: "Premium" },
]

export function MenuContent() {
    const { addItem } = useCart()
    const [activeCategory, setActiveCategory] = useState("starters")

    // Handle scroll spy
    useEffect(() => {
        const handleScroll = () => {
            const sections = categories.map(cat => document.getElementById(cat.id))
            const scrollPosition = window.scrollY + 100

            for (const section of sections) {
                if (section && section.offsetTop <= scrollPosition && (section.offsetTop + section.offsetHeight) > scrollPosition) {
                    setActiveCategory(section.id)
                }
            }
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const scrollToCategory = (id: string) => {
        const element = document.getElementById(id)
        if (element) {
            window.scrollTo({
                top: element.offsetTop - 80,
                behavior: "smooth"
            })
        }
    }

    return (
        <div className="relative bg-background">
            {/* Sticky Category Bar */}
            <div className="sticky top-[70px] z-40 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
                <div className="mx-auto flex max-w-7xl gap-4 overflow-x-auto px-6 py-4 lg:justify-center">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => scrollToCategory(cat.id)}
                            className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all ${activeCategory === cat.id
                                    ? "bg-secondary text-secondary-foreground"
                                    : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
                                }`}
                        >
                            <cat.icon className="h-4 w-4" />
                            {cat.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
                {categories.map((cat) => (
                    <section key={cat.id} id={cat.id} className="mb-24 scroll-mt-32">
                        <div className="mb-12 flex items-center justify-between">
                            <h2 className="font-serif text-3xl text-foreground md:text-4xl">{cat.label}</h2>
                            {cat.id === "pasta" && (
                                <div className="rounded-sm border border-secondary/30 bg-secondary/10 px-4 py-1.5 text-xs font-bold tracking-wider text-secondary uppercase animate-pulse">
                                    Pasta Wednesday: 50% Off
                                </div>
                            )}
                        </div>

                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {menuItems
                                .filter((item) => item.category === cat.id)
                                .map((item, index) => (
                                    <ScrollReveal key={item.id} delay={index * 0.05}>
                                        <div className="group relative overflow-hidden rounded-sm border border-border/50 bg-card/40 hover:bg-card/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20">
                                            {/* Image Area if we want images per card */}
                                            {/* <div className="aspect-[4/3] w-full bg-muted/20 relative"></div> */}

                                            <div className="p-6">
                                                <div className="flex items-start justify-between gap-4">
                                                    <div>
                                                        <h3 className="font-serif text-lg text-foreground group-hover:text-secondary transition-colors">
                                                            {item.name}
                                                        </h3>
                                                        {item.tag && (
                                                            <span className="mt-2 inline-block rounded-sm bg-secondary/20 px-2 py-0.5 text-[10px] tracking-wider text-secondary uppercase">
                                                                {item.tag}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <span className="font-serif text-lg text-secondary">${item.price}</span>
                                                </div>

                                                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                                    {item.description}
                                                </p>

                                                <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-4">
                                                    <button
                                                        onClick={() => addItem({ id: item.id, name: item.name, price: item.price, category: "food" })}
                                                        className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-white transition-colors"
                                                    >
                                                        <Plus className="h-4 w-4" /> Add to Order
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </ScrollReveal>
                                ))}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    )
}
