"use client"

import { GalleryHero } from "@/components/pages/gallery/hero"
import { MasonryGrid } from "@/components/pages/gallery/masonry-grid"

export default function GalleryPage() {
    return (
        <main>
            <GalleryHero />
            <MasonryGrid />
        </main>
    )
}
