"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ScrollReveal } from "@/components/scroll-reveal"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

// Mock data
const images = [
    { id: 1, src: "/images/gallery-1.jpg", category: "Food" },
    { id: 2, src: "/images/gallery-2.jpg", category: "Interior" },
    { id: 3, src: "/images/gallery-3.jpg", category: "Crowd" },
    { id: 4, src: "/images/gallery-4.jpg", category: "Food" },
    { id: 5, src: "/images/gallery-5.jpg", category: "DJs" },
    { id: 6, src: "/images/gallery-6.jpg", category: "Interior" },
    { id: 7, src: "/images/gallery-7.jpg", category: "Crowd" },
    { id: 8, src: "/images/gallery-8.jpg", category: "DJs" },
    { id: 9, src: "/images/gallery-9.jpg", category: "Food" },
]

const categories = ["All", "Food", "Interior", "Crowd", "DJs"]

export function MasonryGrid() {
    const [filter, setFilter] = useState("All")
    const [selectedImage, setSelectedImage] = useState<number | null>(null)

    const filteredImages = filter === "All"
        ? images
        : images.filter(img => img.category === filter)

    const handleNext = (e: React.MouseEvent) => {
        e.stopPropagation()
        const currentIndex = filteredImages.findIndex(img => img.id === selectedImage)
        const nextIndex = (currentIndex + 1) % filteredImages.length
        setSelectedImage(filteredImages[nextIndex].id)
    }

    const handlePrev = (e: React.MouseEvent) => {
        e.stopPropagation()
        const currentIndex = filteredImages.findIndex(img => img.id === selectedImage)
        const prevIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length
        setSelectedImage(filteredImages[prevIndex].id)
    }

    return (
        <section className="relative py-16 lg:py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                {/* Filter */}
                <div className="mb-12 flex flex-wrap justify-center gap-4">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`rounded-full px-6 py-2 text-sm font-medium transition-all duration-300 ${filter === cat
                                    ? "bg-secondary text-secondary-foreground"
                                    : "bg-secondary/10 text-muted-foreground hover:bg-secondary/20 hover:text-foreground"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
                >
                    <AnimatePresence>
                        {filteredImages.map((image) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                key={image.id}
                                className="group relative aspect-square cursor-pointer overflow-hidden rounded-sm"
                                onClick={() => setSelectedImage(image.id)}
                            >
                                <Image
                                    src={image.src}
                                    alt={`Gallery image - ${image.category}`}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    <span className="rounded-full bg-white/20 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                                        {image.category}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImage !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button
                            className="absolute top-6 right-6 p-2 text-white/70 hover:text-white"
                            onClick={() => setSelectedImage(null)}
                        >
                            <X className="h-8 w-8" />
                        </button>

                        <button
                            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 text-white/70 hover:text-white lg:left-8"
                            onClick={handlePrev}
                        >
                            <ChevronLeft className="h-8 w-8 lg:h-12 lg:w-12" />
                        </button>

                        <button
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-white/70 hover:text-white lg:right-8"
                            onClick={handleNext}
                        >
                            <ChevronRight className="h-8 w-8 lg:h-12 lg:w-12" />
                        </button>

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative aspect-[4/3] w-full max-w-5xl overflow-hidden rounded-sm mx-4"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={images.find(img => img.id === selectedImage)?.src || ""}
                                alt="Gallery preview"
                                fill
                                className="object-contain"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}
