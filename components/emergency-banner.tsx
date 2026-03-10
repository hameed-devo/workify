"use client"

import { motion } from "framer-motion"
import { Zap, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function EmergencyBanner() {
  return (
    <section className="relative overflow-hidden bg-destructive py-16 lg:py-20">
      {/* Animated background pulse */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08)_0%,transparent_70%)]" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-destructive-foreground backdrop-blur-sm">
            <Zap className="h-4 w-4 animate-pulse" />
            Emergency Service Available 24/7
          </div>

          <h2 className="text-balance text-3xl font-bold text-destructive-foreground sm:text-4xl lg:text-5xl">
            Need Help Urgently?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-lg text-destructive-foreground/80">
            Find a verified worker within minutes. Our emergency response team connects you with the nearest available professional.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="h-12 min-w-[200px] bg-card text-card-foreground shadow-lg hover:bg-card/90"
            >
              <Phone className="mr-2 h-4 w-4" />
              Request Emergency Help
            </Button>
            <p className="text-sm text-destructive-foreground/60">
              Average response time: 8 minutes
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
