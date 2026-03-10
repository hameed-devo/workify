"use client"

import { motion } from "framer-motion"
import {
  Zap,
  Droplets,
  Wrench,
  Hammer,
  HardHat,
  Wind,
  Paintbrush,
  Settings,
} from "lucide-react"

const services = [
  {
    icon: Zap,
    title: "Electrician",
    description: "Wiring, repairs, installations and electrical safety inspections",
  },
  {
    icon: Droplets,
    title: "Plumber",
    description: "Pipe fitting, leak repairs, fixture installations and drainage",
  },
  {
    icon: Wrench,
    title: "Mechanic",
    description: "Vehicle maintenance, engine repairs and diagnostic services",
  },
  {
    icon: Hammer,
    title: "Carpenter",
    description: "Furniture making, woodwork, fitting and custom builds",
  },
  {
    icon: HardHat,
    title: "Daily Worker",
    description: "General labour, loading, site work and moving services",
  },
  {
    icon: Wind,
    title: "AC Repair",
    description: "AC installation, servicing, gas refilling and maintenance",
  },
  {
    icon: Paintbrush,
    title: "Painter",
    description: "Interior and exterior painting, wall textures and finishes",
  },
  {
    icon: Settings,
    title: "Appliance Repair",
    description: "Washing machine, refrigerator, microwave and TV repairs",
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

export function ServicesSection() {
  return (
    <section id="services" className="bg-background py-24 lg:py-32">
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
            Our Services
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            What We Offer
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Browse our wide range of professional services. Every worker is verified, rated and ready to help.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group cursor-pointer rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-card-foreground">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
