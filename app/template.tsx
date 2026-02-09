"use client"

import { Preloader } from "@/components/preloader"
import { motion } from "framer-motion"

export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Preloader />
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                {children}
            </motion.div>
        </>
    )
}
