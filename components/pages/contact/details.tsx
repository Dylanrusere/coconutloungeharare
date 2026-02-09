"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function ContactDetails() {
    return (
        <section className="pb-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <ScrollReveal>
                    <div className="grid gap-8 lg:grid-cols-2">
                        {/* Map */}
                        <div className="h-[400px] w-full overflow-hidden rounded-sm bg-muted">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15197.641697207606!2d31.144444!3d-17.766667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDQ2JzAwLjAiUyAzMcKwMDgnNDAuMCJF!5e0!3m2!1sen!2szw!4v1634567890123!5m2!1sen!2szw"
                                width="100%"
                                height="100%"
                                style={{ border: 0, filter: "grayscale(1) contrast(1.2)" }}
                                allowFullScreen
                                loading="lazy"
                            ></iframe>
                        </div>

                        {/* Info */}
                        <div className="flex flex-col justify-center space-y-8 p-8 border border-border/50 rounded-sm bg-card/20">
                            <div className="flex items-start gap-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 text-secondary shrink-0">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="mb-1 font-serif text-xl border-foreground">Address</h3>
                                    <p className="text-muted-foreground">359 Glen Helen Way, Glen Lorne<br />Harare, Zimbabwe</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 text-secondary shrink-0">
                                    <Phone className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="mb-1 font-serif text-xl border-foreground">WhatsApp</h3>
                                    <a href="https://wa.me/26378123456789" className="text-muted-foreground hover:text-white transition-colors">
                                        +263 781 23 456 7890
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 text-secondary shrink-0">
                                    <Mail className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="mb-1 font-serif text-xl border-foreground">Email</h3>
                                    <a href="mailto:reservations@coconutlounge.co.zw" className="text-muted-foreground hover:text-white transition-colors">
                                        reservations@coconutlounge.co.zw
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 text-secondary shrink-0">
                                    <Clock className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="mb-1 font-serif text-xl border-foreground">Opening Hours</h3>
                                    <p className="text-muted-foreground">Tue - Sun: 12:00 PM - Late<br />Mon: Closed</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    )
}
