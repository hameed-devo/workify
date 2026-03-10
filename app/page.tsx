"use client"

import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { TopWorkersSection } from "@/components/top-workers-section"
import { EmergencyBanner } from "@/components/emergency-banner"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <TopWorkersSection />
      <EmergencyBanner />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
