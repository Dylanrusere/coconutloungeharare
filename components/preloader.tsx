"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

export function Preloader() {
    const [complete, setComplete] = useState(false)
    const [progress, setProgress] = useState(0)

    // Block scroll while loading
    useEffect(() => {
        document.body.style.overflow = "hidden"

        // Simulate loading progress
        const timer = setInterval(() => {
            setProgress((prev) => {
                const next = prev + Math.random() * 10
                if (next >= 100) {
                    clearInterval(timer)
                    setTimeout(() => setComplete(true), 500) // gentle pause before exit
                    return 100
                }
                return next
            })
        }, 100)

        return () => {
            document.body.style.overflow = "auto"
            clearInterval(timer)
        }
    }, [])

    // Restore scroll when complete
    useEffect(() => {
        if (complete) {
            document.body.style.overflow = "auto"
        }
    }, [complete])

    return (
        <AnimatePresence>
            {!complete && (
                <motion.div
                    className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#142a1e] text-[#e0d5c1]"
                    initial={{ y: 0 }}
                    exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
                >
                    <div className="relative mb-4 overflow-hidden">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="relative h-24 w-24 md:h-32 md:w-32 mx-auto"
                        >
                            <Image
                                src="/images/logo.png"
                                alt="Coconut Lounge Logo"
                                fill
                                className="object-contain"
                                priority
                            />
                        </motion.div>
                    </div>

                    <div className="relative overflow-hidden">
                        <motion.h1
                            className="font-playfair text-4xl md:text-6xl lg:text-8xl font-bold tracking-tighter"
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        >
                            COCONUT LOUNGE
                        </motion.h1>
                    </div>

                    <div className="relative overflow-hidden mt-2">
                        <motion.p
                            className="font-inter text-sm md:text-base uppercase tracking-[0.3em] text-[#e0d5c1]/70"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                        >
                            Harare
                        </motion.p>
                    </div>

                    <motion.div
                        className="absolute bottom-10 right-10 md:bottom-20 md:right-20 font-inter text-6xl md:text-8xl font-bold opacity-20"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.1 }}
                        transition={{ duration: 1 }}
                    >
                        {Math.round(progress)}%
                    </motion.div>

                    {/* Progress Line */}
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
                        <motion.div
                            className="h-full bg-[#e0d5c1]"
                            style={{ width: `${progress}%` }}
                            transition={{ ease: "linear" }}
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
