"use client"

import { motion } from "framer-motion"
import { Search, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-hero-bg">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
        aria-hidden="true"
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-hero-bg/80 via-hero-bg/70 to-hero-bg/90" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-32 text-center lg:px-8">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-hero-foreground/80 backdrop-blur-sm"
        >
          <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
          Trusted by 10,000+ users across 50 cities
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-balance text-4xl font-bold leading-tight tracking-tight text-hero-foreground sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Find Skilled Workers
          <br />
          <span className="text-primary">Near You Instantly</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-hero-foreground/60 md:text-xl"
        >
          Electricians &bull; Mechanics &bull; Plumbers &bull; Carpenters &bull; Daily Workers
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mx-auto mt-3 max-w-xl text-pretty text-base text-hero-foreground/50"
        >
          Book trusted professionals in minutes. Pay only after the work is done.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.7 }}
  className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
>

  <Link href="/search-workers">
    <Button
      size="lg"
      className="group h-12 min-w-[180px] bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
    >
      <Search className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
      Find Workers
    </Button>
  </Link>

  <Link href="/worker-register">
    <Button
      size="lg"
      variant="outline"
      className="group h-12 min-w-[180px] border-blue-600 text-blue-600 bg-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-600 hover:text-white hover:shadow-xl hover:shadow-blue-600/30"
    >
      <UserPlus className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
      Become a Worker
    </Button>
  </Link>

</motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mx-auto mt-16 grid max-w-lg grid-cols-3 gap-8"
        >
          {[
            { value: "10K+", label: "Workers" },
            { value: "50+", label: "Cities" },
            { value: "4.9", label: "Avg Rating" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-hero-foreground md:text-3xl">{stat.value}</div>
              <div className="mt-1 text-sm text-hero-foreground/50">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" aria-hidden="true" />
    </section>
  )
}
