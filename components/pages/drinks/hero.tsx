"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"

export function DrinksHero() {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    })

    // Parallax effect
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])

    return (
        <section ref={ref} className="relative h-[60vh] min-h-[400px] overflow-hidden">
            <motion.div style={{ y }} className="absolute inset-0 h-full w-full">
                <div
                    className="absolute inset-0 bg-[url('/images/cocktail-1.jpg')] bg-cover bg-center"
                    role="img"
                    aria-label="Signature Cocktails"
                />
                <div className="absolute inset-0 bg-black/60" />
            </motion.div>

            <div className="relative flex h-full items-center justify-center text-center">
                <div className="px-6">
                    <ScrollReveal>
                        <h1 className="font-serif text-5xl text-white md:text-7xl">
                            Liquid Artistry.
                        </h1>
                    </ScrollReveal>
                    <ScrollReveal delay={0.1}>
                        <p className="mt-4 text-xl text-white/90 font-light">
                            Crafted cocktails & premium bottle service.
                        </p>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    )
}
