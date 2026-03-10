"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Anita Desai",
    role: "Homeowner, Mumbai",
    content:
      "Workify saved me during a plumbing emergency at midnight. The plumber arrived in 15 minutes and fixed everything perfectly. Absolutely reliable service!",
    rating: 5,
  },
  {
    name: "Vikram Mehta",
    role: "Business Owner, Delhi",
    content:
      "I use Workify regularly for my office maintenance needs. The electricians are highly skilled, and the booking process is seamless. Highly recommended!",
    rating: 5,
  },
  {
    name: "Sanya Kapoor",
    role: "Apartment Resident, Bangalore",
    content:
      "Finally, a platform where I can trust the workers. Every carpenter I have booked through Workify has been professional and punctual. Great ratings system!",
    rating: 5,
  },
  {
    name: "Rohit Agarwal",
    role: "Restaurant Owner, Pune",
    content:
      "The AC repair service was fantastic. The technician diagnosed the issue quickly and had it fixed within an hour. Fair pricing and zero hassle.",
    rating: 4,
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prev = useCallback(() => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    )
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  const testimonial = testimonials[currentIndex]

  return (
    <section className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
            Testimonials
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            What Our Customers Say
          </h2>
        </motion.div>

        {/* Testimonial Card */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm lg:p-12"
            >
              <Quote className="mx-auto mb-6 h-10 w-10 text-primary/20" />

              <p className="text-pretty text-lg leading-relaxed text-card-foreground lg:text-xl">
                {`"${testimonial.content}"`}
              </p>

              {/* Rating */}
              <div className="mt-6 flex items-center justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < testimonial.rating
                        ? "fill-amber-400 text-amber-400"
                        : "fill-muted text-muted"
                    }`}
                  />
                ))}
              </div>

              <h4 className="mt-4 text-lg font-semibold text-card-foreground">
                {testimonial.name}
              </h4>
              <p className="text-sm text-muted-foreground">{testimonial.role}</p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === currentIndex
                      ? "w-8 bg-primary"
                      : "w-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
