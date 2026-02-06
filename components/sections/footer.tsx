"use client"

import { ScrollReveal } from "../scroll-reveal"

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

export function FooterSection() {
  return (
    <footer className="border-t border-border/30 bg-card/30">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col items-center gap-8 text-center">
            {/* Logo */}
            <div>
              <span className="font-serif text-2xl tracking-wide text-foreground">
                COCONUT
              </span>
              <span className="ml-1 font-serif text-2xl tracking-wide text-secondary">
                LOUNGE
              </span>
            </div>

            {/* Tagline */}
            <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
              Where tropical elegance meets Harare nightlife. 
              A space for those who appreciate the art of gathering — 
              good food, good music, good company.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-border/30 text-muted-foreground transition-all duration-300 hover:border-secondary/50 hover:text-secondary"
                aria-label="Follow us on Instagram"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-border/30 text-muted-foreground transition-all duration-300 hover:border-secondary/50 hover:text-secondary"
                aria-label="Follow us on Facebook"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
            </div>

            {/* Divider */}
            <div className="w-16 border-t border-border/30" />

            {/* Copyright */}
            <p className="text-xs tracking-wider text-muted-foreground">
              &copy; {new Date().getFullYear()} Coconut Lounge Harare. All rights reserved.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  )
}
