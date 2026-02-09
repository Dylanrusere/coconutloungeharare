"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"

export function AboutHero() {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    })

    // Parallax effect
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])

    return (
        <section ref={ref} className="relative h-[70vh] min-h-[500px] overflow-hidden">
            <motion.div style={{ y }} className="absolute inset-0 h-full w-full">
                <div
                    className="absolute inset-0 bg-[url('/images/about.jpg')] bg-cover bg-center"
                    role="img"
                    aria-label="Coconut Lounge Interior"
                />
                <div className="absolute inset-0 bg-black/50" />
            </motion.div>

            <div className="relative flex h-full items-center justify-center text-center">
                <div className="px-6">
                    <ScrollReveal>
                        <h1 className="font-serif text-5xl text-white md:text-7xl">
                            Our Story.
                        </h1>
                    </ScrollReveal>
                    <ScrollReveal delay={0.1}>
                        <div className="mt-4 h-1 w-24 bg-secondary mx-auto" />
                    </ScrollReveal>
                </div>
            </div>
        </section>
    )
}
