"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"

export function OrderHero() {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    })

    // Parallax effect
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])

    return (
        <section ref={ref} className="relative h-[40vh] min-h-[400px] overflow-hidden">
            <motion.div style={{ y }} className="absolute inset-0 h-full w-full">
                <div
                    className="absolute inset-0 bg-[url('/images/food-2.jpg')] bg-cover bg-center"
                    role="img"
                    aria-label="Delicious Food"
                />
                <div className="absolute inset-0 bg-black/60" />
            </motion.div>

            <div className="relative flex h-full items-center justify-center text-center">
                <div className="px-6">
                    <ScrollReveal>
                        <h1 className="font-serif text-5xl text-white mb-4">Order the Experience.</h1>
                    </ScrollReveal>
                    <ScrollReveal delay={0.1}>
                        <p className="text-white/80 max-w-lg mx-auto">
                            Select your favorites for tableside service or takeaway.
                            (Demo Ordering System)
                        </p>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    )
}
