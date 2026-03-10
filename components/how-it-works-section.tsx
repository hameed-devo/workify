"use client"

import { motion } from "framer-motion"
import { Search, CalendarCheck, CreditCard } from "lucide-react"

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Search Workers",
    description:
      "Enter your location and the service you need. Browse verified professionals near you with ratings and reviews.",
  },
  {
    icon: CalendarCheck,
    step: "02",
    title: "Book Instantly",
    description:
      "Choose a worker that fits your needs and schedule. Confirm the booking with one tap -- no long waits.",
  },
  {
    icon: CreditCard,
    step: "03",
    title: "Pay After Work",
    description:
      "Only pay once the job is complete and you are satisfied. Multiple secure payment options available.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
            How It Works
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            3 Simple Steps
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Getting help has never been easier. Find, book, and pay -- all in minutes.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative text-center"
            >
              {/* Connector line (desktop only) */}
              {index < steps.length - 1 && (
                <div
                  className="absolute top-12 left-[calc(50%+48px)] hidden h-0.5 w-[calc(100%-96px)] bg-border md:block"
                  aria-hidden="true"
                />
              )}

              <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-card shadow-lg shadow-primary/5">
                <item.icon className="h-10 w-10 text-primary" />
                <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {item.step}
                </span>
              </div>

              <h3 className="mb-3 text-xl font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mx-auto max-w-xs text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
