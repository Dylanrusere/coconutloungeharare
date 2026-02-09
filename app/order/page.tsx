"use client"

import { OrderHero } from "@/components/pages/order/hero"
import { OrderListing } from "@/components/pages/order/listing"

export default function OrderPage() {
    return (
        <main>
            <OrderHero />
            <OrderListing />
        </main>
    )
}
