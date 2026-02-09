"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ArrowRight } from "lucide-react"

export function AboutCTA() {
    return (
        <section className="relative py-32 overflow-hidden bg-secondary">
            <div className="absolute inset-0 bg-[url('/images/gallery-6.jpg')] bg-cover bg-center mix-blend-multiply opacity-20" />

            <div className="relative mx-auto max-w-4xl px-6 text-center">
                <ScrollReveal>
                    <h2 className="mb-6 font-serif text-4xl text-secondary-foreground md:text-6xl">
                        Experience it Yourself.
                    </h2>
                    <p className="mb-10 text-xl text-secondary-foreground/80 max-w-2xl mx-auto">
                        Whether for a quiet dinner or a spirited night out, we have a table waiting for you.
                    </p>
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Link
                            href="/reservations"
                            className="inline-flex items-center gap-2 rounded-sm bg-black px-8 py-4 text-sm font-bold tracking-widest text-white uppercase transition-colors hover:bg-white hover:text-black"
                        >
                            Book a Table
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </motion.div>
                </ScrollReveal>
            </div>
        </section>
    )
}
