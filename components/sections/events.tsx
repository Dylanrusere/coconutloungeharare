"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, Calendar, Clock, Music } from "lucide-react"
import { ScrollReveal } from "../scroll-reveal"

const events = [
  {
    title: "R&B Saturday",
    subtitle: "The Night That Moves Harare",
    description: "Smooth vocals, slow jams, and soulful energy. Our flagship Saturday night experience with resident DJ Soulflip and special guest vocalists.",
    date: "Every Saturday",
    time: "8 PM - Late",
    image: "/images/event-1.jpg",
    tag: "Weekly",
  },
  {
    title: "Pasta Wednesday",
    subtitle: "Half Price, Full Flavour",
    description: "50% off the entire pasta menu every Wednesday. Bring your people, bring your appetite. Paired with our curated wine selection.",
    date: "Every Wednesday",
    time: "6 PM - 10 PM",
    image: "/images/food-1.jpg",
    tag: "Special",
  },
  {
    title: "Sundowner Sessions",
    subtitle: "Golden Hour at the Lounge",
    description: "Live acoustic sets, craft cocktails, and the best sunset view in Glen Lorne. A weekly ritual for those who know.",
    date: "Every Friday",
    time: "4 PM - 7 PM",
    image: "/images/gallery-2.jpg",
    tag: "Live Music",
  },
  {
    title: "Afro Fusion Night",
    subtitle: "Where Africa Meets the World",
    description: "A curated evening of Afrobeats, Amapiano, and global sounds. DJ lineups that make you move and a menu inspired by the continent.",
    date: "First Saturday Monthly",
    time: "9 PM - 3 AM",
    image: "/images/gallery-5.jpg",
    tag: "Monthly",
  },
]

export function EventsSection() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const amount = direction === "left" ? -400 : 400
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" })
    }
  }

  return (
    <section id="events" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <ScrollReveal>
              <p className="mb-4 text-sm tracking-[0.3em] text-secondary uppercase">
                {"What's On"}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl">
                <span className="text-balance">Events & Experiences</span>
              </h2>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2}>
            <div className="hidden gap-2 md:flex">
              <button
                type="button"
                onClick={() => scroll("left")}
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-border/50 text-muted-foreground transition-all hover:border-secondary/50 hover:text-secondary"
                aria-label="Scroll events left"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-border/50 text-muted-foreground transition-all hover:border-secondary/50 hover:text-secondary"
                aria-label="Scroll events right"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </ScrollReveal>
        </div>

        {/* Horizontal Scroll */}
        <div
          ref={scrollRef}
          className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scrollbar-hide"
          style={{ scrollbarWidth: "none" }}
        >
          {events.map((event, i) => (
            <ScrollReveal key={event.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="group w-[340px] flex-shrink-0 snap-start overflow-hidden rounded-sm border border-border/30 bg-card/50 backdrop-blur-sm transition-all duration-500 hover:border-secondary/30 md:w-[380px]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={event.image || "/placeholder.svg"}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  <span className="absolute top-4 left-4 rounded-sm bg-secondary/90 px-2 py-1 text-[10px] tracking-wider text-secondary-foreground uppercase">
                    {event.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl text-foreground">{event.title}</h3>
                  <p className="mt-1 text-sm text-secondary">{event.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{event.description}</p>
                  <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-secondary" />
                      {event.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-secondary" />
                      {event.time}
                    </span>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* DJ Highlight */}
        <ScrollReveal delay={0.2}>
          <div className="mt-16 flex flex-col items-center justify-center gap-4 rounded-sm border border-border/30 bg-card/30 px-8 py-10 text-center backdrop-blur-sm md:flex-row md:text-left">
            <Music className="h-8 w-8 text-secondary" />
            <div>
              <h3 className="font-serif text-xl text-foreground">Resident DJs & Live Performers</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                From Afrobeats to deep house, R&B to live jazz — our sound is curated, never random. 
                Follow us on Instagram for weekly lineups.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
