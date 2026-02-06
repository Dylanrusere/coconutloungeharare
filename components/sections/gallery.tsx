"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { ScrollReveal } from "../scroll-reveal"

const galleryImages = [
  { src: "/images/gallery-1.jpg", alt: "Guests celebrating at Coconut Lounge", span: "col-span-2 row-span-2" },
  { src: "/images/gallery-2.jpg", alt: "Outdoor terrace at night", span: "" },
  { src: "/images/gallery-3.jpg", alt: "Bartender crafting cocktails", span: "" },
  { src: "/images/gallery-4.jpg", alt: "Dessert presentation", span: "" },
  { src: "/images/gallery-5.jpg", alt: "Live music performance", span: "" },
  { src: "/images/gallery-6.jpg", alt: "Lounge interior details", span: "col-span-2" },
]

export function GallerySection() {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <section id="gallery" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="mb-4 text-center text-sm tracking-[0.3em] text-secondary uppercase">
            The Atmosphere
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="mb-16 text-center font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl">
            <span className="text-balance">Feel the Energy</span>
          </h2>
        </ScrollReveal>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {galleryImages.map((img, i) => (
            <ScrollReveal key={img.src} delay={i * 0.08} className={img.span}>
              <button
                type="button"
                onClick={() => setSelected(img.src)}
                className="group relative block aspect-square w-full overflow-hidden rounded-sm"
              >
                <Image
                  src={img.src || "/placeholder.svg"}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-background/0 transition-all duration-500 group-hover:bg-background/30" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="text-xs tracking-[0.2em] text-foreground uppercase">View</span>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-xl p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              className="relative max-h-[85vh] max-w-5xl w-full aspect-[4/3]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selected || "/placeholder.svg"}
                alt="Gallery view"
                fill
                className="rounded-sm object-contain"
              />
            </motion.div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-6 right-6 p-2 text-foreground transition-colors hover:text-secondary"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
