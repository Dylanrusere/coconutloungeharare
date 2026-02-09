"use client"

import { ReservationsHero } from "@/components/pages/reservations/hero"
import { ReservationForm } from "@/components/pages/reservations/form"

export default function ReservationsPage() {
    return (
        <main>
            <ReservationsHero />
            <ReservationForm />
        </main>
    )
}
