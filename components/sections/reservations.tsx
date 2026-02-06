"use client"

import React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CalendarDays, Clock, Users, Sparkles, Check } from "lucide-react"
import { ScrollReveal } from "../scroll-reveal"

const timeSlots = ["5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"]
const guestCounts = ["1", "2", "3", "4", "5", "6", "7", "8+"]
const occasions = ["Casual Dining", "Date Night", "Birthday", "Anniversary", "Business Dinner", "Celebration"]

export function ReservationsSection() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    occasion: "",
    notes: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="reservations" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,hsl(155_40%_12%/0.2),transparent_60%)]" />

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="mb-4 text-center text-sm tracking-[0.3em] text-secondary uppercase">
            Join Us
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="text-center font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl">
            <span className="text-balance">Reserve Your Table</span>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p className="mx-auto mt-4 max-w-md text-center text-pretty text-muted-foreground">
            Secure your spot at Coconut Lounge. Walk-ins welcome, but reservations 
            guarantee your perfect evening.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="mt-12 flex flex-col items-center gap-4 rounded-sm border border-secondary/20 bg-card/50 px-8 py-16 text-center backdrop-blur-sm"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ duration: 0.5 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/20"
                >
                  <Check className="h-8 w-8 text-secondary" />
                </motion.div>
                <h3 className="font-serif text-2xl text-foreground">Reservation Confirmed</h3>
                <p className="text-sm text-muted-foreground">
                  {"We'll see you soon. A confirmation will be sent to your email."}
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="mt-12 rounded-sm border border-border/30 bg-card/50 p-6 backdrop-blur-sm md:p-10"
              >
                {/* Name + Email */}
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="res-name" className="mb-2 block text-xs tracking-wider text-muted-foreground uppercase">
                      Full Name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-sm border border-border/50 bg-muted/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-secondary/50 focus:outline-none"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="res-email" className="mb-2 block text-xs tracking-wider text-muted-foreground uppercase">
                      Email
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-sm border border-border/50 bg-muted/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-secondary/50 focus:outline-none"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>

                {/* Phone + Date */}
                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="res-phone" className="mb-2 block text-xs tracking-wider text-muted-foreground uppercase">
                      Phone
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-sm border border-border/50 bg-muted/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-secondary/50 focus:outline-none"
                      placeholder="+263 ..."
                    />
                  </div>
                  <div>
                    <label htmlFor="res-date" className="mb-2 flex items-center gap-2 text-xs tracking-wider text-muted-foreground uppercase">
                      <CalendarDays className="h-3.5 w-3.5 text-secondary" />
                      Date
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full rounded-sm border border-border/50 bg-muted/30 px-4 py-3 text-sm text-foreground focus:border-secondary/50 focus:outline-none [color-scheme:dark]"
                    />
                  </div>
                </div>

                {/* Time */}
                <div className="mt-5">
                  <label className="mb-2 flex items-center gap-2 text-xs tracking-wider text-muted-foreground uppercase">
                    <Clock className="h-3.5 w-3.5 text-secondary" />
                    Preferred Time
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setFormData({ ...formData, time: slot })}
                        className={`rounded-sm px-4 py-2 text-xs transition-all duration-300 ${
                          formData.time === slot
                            ? "border border-secondary/40 bg-secondary/10 text-secondary"
                            : "border border-border/30 text-muted-foreground hover:border-border hover:text-foreground"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Guests */}
                <div className="mt-5">
                  <label className="mb-2 flex items-center gap-2 text-xs tracking-wider text-muted-foreground uppercase">
                    <Users className="h-3.5 w-3.5 text-secondary" />
                    Number of Guests
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {guestCounts.map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setFormData({ ...formData, guests: count })}
                        className={`flex h-10 w-10 items-center justify-center rounded-sm text-xs transition-all duration-300 ${
                          formData.guests === count
                            ? "border border-secondary/40 bg-secondary/10 text-secondary"
                            : "border border-border/30 text-muted-foreground hover:border-border hover:text-foreground"
                        }`}
                      >
                        {count}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Occasion */}
                <div className="mt-5">
                  <label className="mb-2 flex items-center gap-2 text-xs tracking-wider text-muted-foreground uppercase">
                    <Sparkles className="h-3.5 w-3.5 text-secondary" />
                    Occasion (Optional)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {occasions.map((occ) => (
                      <button
                        key={occ}
                        type="button"
                        onClick={() => setFormData({ ...formData, occasion: occ })}
                        className={`rounded-sm px-4 py-2 text-xs transition-all duration-300 ${
                          formData.occasion === occ
                            ? "border border-secondary/40 bg-secondary/10 text-secondary"
                            : "border border-border/30 text-muted-foreground hover:border-border hover:text-foreground"
                        }`}
                      >
                        {occ}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div className="mt-5">
                  <label htmlFor="res-notes" className="mb-2 block text-xs tracking-wider text-muted-foreground uppercase">
                    Special Requests
                  </label>
                  <textarea
                    id="res-notes"
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full rounded-sm border border-border/50 bg-muted/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-secondary/50 focus:outline-none"
                    placeholder="Any dietary requirements or preferences..."
                  />
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full rounded-sm bg-secondary py-3 text-sm tracking-widest text-secondary-foreground uppercase transition-all duration-300 hover:bg-secondary/90"
                >
                  Confirm Reservation
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </ScrollReveal>
      </div>
    </section>
  )
}
