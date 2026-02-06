"use client"

import Image from "next/image"
import { ScrollReveal } from "../scroll-reveal"
import { Utensils, Music, Users, Sparkles } from "lucide-react"

const values = [
  {
    icon: Utensils,
    title: "Culinary Craft",
    description: "Every plate tells a story — bold African flavours refined with international technique.",
  },
  {
    icon: Music,
    title: "Soulful Rhythm",
    description: "From Afrobeats to R&B, our soundscapes set the mood for every moment.",
  },
  {
    icon: Users,
    title: "Community",
    description: "A gathering place for creatives, tastemakers, and those who appreciate the finer things.",
  },
  {
    icon: Sparkles,
    title: "Experience",
    description: "Not just a venue — a feeling. Every visit is curated, every detail intentional.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <ScrollReveal>
              <p className="mb-4 text-sm tracking-[0.3em] text-secondary uppercase">
                Our Story
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
                <span className="text-balance">More Than a Lounge.</span>
                <br />
                <span className="text-secondary">A Lifestyle.</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
                Coconut Lounge was born from a simple belief: Harare deserves a space where 
                elegance meets energy. Where you can savour handcrafted cocktails at sunset, 
                share a meal that sparks conversation, and dance until the city sleeps.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <p className="mt-4 max-w-lg text-pretty leading-relaxed text-muted-foreground">
                Nestled in Glen Lorne, we blend tropical warmth with contemporary sophistication 
                — a destination for those who know that the best nights are never planned, just felt.
              </p>
            </ScrollReveal>
          </div>

          {/* Image */}
          <ScrollReveal direction="right" delay={0.2}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src="/images/about.jpg"
                alt="Coconut Lounge dining experience"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
          </ScrollReveal>
        </div>

        {/* Values Grid */}
        <div className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => (
            <ScrollReveal key={value.title} delay={i * 0.1}>
              <div className="group rounded-sm border border-border/50 bg-card/50 p-8 backdrop-blur-sm transition-all duration-500 hover:border-secondary/30 hover:bg-card">
                <value.icon className="mb-4 h-6 w-6 text-secondary transition-transform duration-500 group-hover:scale-110" />
                <h3 className="mb-2 font-serif text-lg text-foreground">{value.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{value.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
