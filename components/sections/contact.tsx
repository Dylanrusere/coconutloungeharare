"use client"

import { MapPin, Phone, Clock, MessageCircle } from "lucide-react"
import { ScrollReveal } from "../scroll-reveal"

const hours = [
  { day: "Monday - Thursday", time: "12:00 PM - 11:00 PM" },
  { day: "Friday", time: "12:00 PM - 2:00 AM" },
  { day: "Saturday", time: "10:00 AM - 2:00 AM" },
  { day: "Sunday", time: "10:00 AM - 10:00 PM" },
]

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="mb-4 text-center text-sm tracking-[0.3em] text-secondary uppercase">
            Find Us
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="text-center font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl">
            <span className="text-balance">Contact & Location</span>
          </h2>
        </ScrollReveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          {/* Info */}
          <div className="flex flex-col gap-8">
            <ScrollReveal>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-sm border border-border/30 bg-card/50">
                  <MapPin className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-foreground">Address</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    359 Glen Helen Way, Glen Lorne
                    <br />
                    Harare, Zimbabwe
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-sm border border-border/30 bg-card/50">
                  <Phone className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-foreground">Get in Touch</h3>
                  <a
                    href="https://wa.me/2637812345678"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-2 text-sm text-secondary transition-colors hover:text-secondary/80"
                  >
                    <MessageCircle className="h-4 w-4" />
                    +263 781 23 456 7890
                  </a>
                  <p className="mt-1 text-xs text-muted-foreground">WhatsApp for reservations & enquiries</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-sm border border-border/30 bg-card/50">
                  <Clock className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <h3 className="mb-3 font-serif text-lg text-foreground">Business Hours</h3>
                  <div className="flex flex-col gap-2">
                    {hours.map((h) => (
                      <div key={h.day} className="flex items-center justify-between gap-8 text-sm">
                        <span className="text-muted-foreground">{h.day}</span>
                        <span className="text-foreground">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Map */}
          <ScrollReveal direction="right" delay={0.2}>
            <div className="relative aspect-square overflow-hidden rounded-sm border border-border/30 lg:aspect-[4/3]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3796.4!2d31.0!3d-17.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDQ1JzAwLjAiUyAzMcKwMDAnMDAuMCJF!5e0!3m2!1sen!2szw!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg) saturate(0.3) brightness(0.7)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Coconut Lounge location on map"
                className="absolute inset-0"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
