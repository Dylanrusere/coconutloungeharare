"use client"

import { useState } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Loader2, Check } from "lucide-react"

export function ReservationForm() {
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
            setSuccess(true)
        }, 1500)
    }

    if (success) {
        return (
            <section className="py-24 bg-background">
                <div className="mx-auto max-w-md px-6 text-center">
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                        <Check className="h-8 w-8" />
                    </div>
                    <h2 className="mb-4 font-serif text-3xl text-foreground">Reservation Confirmed</h2>
                    <p className="text-muted-foreground">
                        Thank you for choosing Coconut Lounge. We look forward to hosting you.
                        A confirmation has been sent to your email.
                    </p>
                </div>
            </section>
        )
    }

    return (
        <section className="py-24 bg-background">
            <div className="mx-auto max-w-xl px-6">
                <ScrollReveal>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid gap-6 sm:grid-cols-2">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                                <input
                                    id="name"
                                    required
                                    className="w-full rounded-sm border border-border/50 bg-card/50 px-4 py-3 text-foreground focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="phone" className="text-sm font-medium text-foreground">Phone</label>
                                <input
                                    id="phone"
                                    type="tel"
                                    required
                                    className="w-full rounded-sm border border-border/50 bg-card/50 px-4 py-3 text-foreground focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
                                    placeholder="+263 7..."
                                />
                            </div>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2">
                            <div className="space-y-2">
                                <label htmlFor="date" className="text-sm font-medium text-foreground">Date</label>
                                <input
                                    id="date"
                                    type="date"
                                    required
                                    className="w-full rounded-sm border border-border/50 bg-card/50 px-4 py-3 text-foreground focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="time" className="text-sm font-medium text-foreground">Time</label>
                                <select
                                    id="time"
                                    required
                                    className="w-full rounded-sm border border-border/50 bg-card/50 px-4 py-3 text-foreground focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
                                >
                                    <option>18:00</option>
                                    <option>19:00</option>
                                    <option>20:00</option>
                                    <option>21:00</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="guests" className="text-sm font-medium text-foreground">Guests</label>
                            <select
                                id="guests"
                                required
                                className="w-full rounded-sm border border-border/50 bg-card/50 px-4 py-3 text-foreground focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
                            >
                                <option>2 People</option>
                                <option>3 People</option>
                                <option>4 People</option>
                                <option>5+ People</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="occasion" className="text-sm font-medium text-foreground">Occasion (Optional)</label>
                            <input
                                id="occasion"
                                className="w-full rounded-sm border border-border/50 bg-card/50 px-4 py-3 text-foreground focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
                                placeholder="Birthday, Anniversary, etc."
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-sm bg-white py-3 text-sm font-bold uppercase tracking-wider text-black transition-colors hover:bg-secondary hover:text-secondary-foreground disabled:opacity-50"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <Loader2 className="h-4 w-4 animate-spin" /> Processing
                                </span>
                            ) : (
                                "Confirm Reservation"
                            )}
                        </button>
                    </form>
                </ScrollReveal>
            </div>
        </section>
    )
}
