"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"

export function GalleryHero() {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    })

    // Parallax effect
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])

    return (
        <section ref={ref} className="relative h-[50vh] overflow-hidden">
            <motion.div style={{ y }} className="absolute inset-0 h-full w-full">
                <div
                    className="absolute inset-0 bg-[url('/images/gallery-1.jpg')] bg-cover bg-center"
                    role="img"
                    aria-label="Gallery ambiance"
                />
                <div className="absolute inset-0 bg-black/60" />
            </motion.div>

            <div className="relative flex h-full items-center justify-center text-center">
                <div className="px-6">
                    <ScrollReveal>
                        <h1 className="font-serif text-4xl leading-tight text-white md:text-6xl">
                            Moments at <span className="italic text-secondary">Coconut.</span>
                        </h1>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    )
}
