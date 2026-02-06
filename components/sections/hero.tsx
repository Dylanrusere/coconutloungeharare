"use client"

import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  return (
    <section id="home" className="relative flex h-screen items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Coconut Lounge interior with tropical ambiance"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-4 text-sm tracking-[0.3em] text-secondary uppercase"
        >
          Harare&apos;s Premier Lifestyle Destination
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl leading-tight tracking-tight text-foreground md:text-7xl lg:text-8xl"
        >
          <span className="text-balance">Elevate Your</span>
          <br />
          <span className="text-secondary">Lifestyle.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mx-auto mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground"
        >
          Where good food, good music, and good people meet. A premium social experience rooted in culture and crafted with soul.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#menu"
            className="inline-flex items-center justify-center rounded-sm border border-secondary/30 bg-secondary/10 px-8 py-3 text-sm tracking-widest text-secondary uppercase backdrop-blur-sm transition-all duration-300 hover:border-secondary/60 hover:bg-secondary/20"
          >
            View Menu
          </a>
          <a
            href="#reservations"
            className="inline-flex items-center justify-center rounded-sm border border-foreground/20 bg-foreground/5 px-8 py-3 text-sm tracking-widest text-foreground uppercase backdrop-blur-sm transition-all duration-300 hover:border-foreground/40 hover:bg-foreground/10"
          >
            Reserve a Table
          </a>
          <a
            href="#events"
            className="inline-flex items-center justify-center rounded-sm px-8 py-3 text-sm tracking-widest text-muted-foreground uppercase transition-all duration-300 hover:text-foreground"
          >
            {"What's On"}
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
          <ChevronDown className="h-4 w-4" />
        </motion.a>
      </motion.div>
    </section>
  )
}
