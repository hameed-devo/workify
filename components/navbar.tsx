"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Find Workers", href: "#search-workers" },
  { label: "Become a Worker", href: "#how-it-works" },
  { label: "Services", href: "#services" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("token")
    const userId = localStorage.getItem("userId")
    const workerId = localStorage.getItem("workerId")

    if (token) {
      setIsLoggedIn(true)
    }
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 right-0 left-0 z-50 border-b border-white/10 bg-hero-bg/80 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
          {/* Logo */}
          <Link href="#" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight text-hero-foreground">
              Workify
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-hero-foreground/70 transition-colors hover:text-hero-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            {!isLoggedIn ? (
              <>
                <Button
                  onClick={() => setShowLoginModal(true)}
                  variant="ghost"
                  className="text-hero-foreground hover:bg-white/10"
                >
                  Login
                </Button>

                <Link href="/user-register">
                  <Button
                    variant="outline"
                    className="border-blue-600 text-blue-600 bg-white hover:bg-blue-600 hover:text-white"
                  >
                    Sign Up
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/user-dashboard">
                  <Button
                    variant="outline"
                    className="border-white/40 text-white"
                  >
                    Dashboard
                  </Button>
                </Link>

                <Button
                  variant="destructive"
                  onClick={() => {
                    localStorage.removeItem("token")
                    localStorage.removeItem("userId")
                    localStorage.removeItem("workerId")
                    window.location.reload()
                  }}
                >
                  Logout
                </Button>
              </>
            )}

            <Button className="bg-destructive text-destructive-foreground shadow-lg shadow-destructive/25 hover:bg-destructive/90">
              <Zap className="mr-1.5 h-4 w-4" />
              Emergency Request
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="rounded-md p-2 text-hero-foreground lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden border-t border-white/10 bg-hero-bg/95 backdrop-blur-xl lg:hidden"
            >
              <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-3 py-2.5 text-sm font-medium text-hero-foreground/70 transition-colors hover:bg-white/10 hover:text-hero-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
                  {!isLoggedIn ? (
                    <>
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start text-hero-foreground/70 hover:bg-white/10 hover:text-hero-foreground"
                        onClick={() => {
                          setShowLoginModal(true)
                          setMobileOpen(false)
                        }}
                      >
                        Login
                      </Button>
                      <Link href="/user-register" onClick={() => setMobileOpen(false)}>
                        <Button className="!bg-blue-600 !text-white hover:!bg-blue-700 shadow-md w-full">
                          Sign Up
                        </Button>
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link href="/user-dashboard" onClick={() => setMobileOpen(false)}>
                        <Button variant="outline" className="border-white/40 text-white w-full">
                          Dashboard
                        </Button>
                      </Link>
                      <Button
                        variant="destructive"
                        className="w-full"
                        onClick={() => {
                          localStorage.removeItem("token")
                          localStorage.removeItem("userId")
                          localStorage.removeItem("workerId")
                          window.location.reload()
                        }}
                      >
                        Logout
                      </Button>
                    </>
                  )}
                  <Button className="w-full bg-destructive text-destructive-foreground shadow-lg shadow-destructive/25 hover:bg-destructive/90">
                    <Zap className="mr-1.5 h-4 w-4" />
                    Emergency Request
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Login Selection Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-8 rounded-lg w-[400px]">
            <h2 className="text-2xl font-bold mb-6 text-center">Choose Login Type</h2>
            
            <div className="space-y-4">
              <Link
                href="/user-login"
                onClick={() => setShowLoginModal(false)}
                className="block w-full bg-blue-600 text-white px-6 py-3 rounded-lg text-center hover:bg-blue-700 transition-colors"
              >
                User Login
              </Link>

              <Link
                href="/worker-login"
                onClick={() => setShowLoginModal(false)}
                className="block w-full bg-green-600 text-white px-6 py-3 rounded-lg text-center hover:bg-green-700 transition-colors"
              >
                Worker Login
              </Link>
            </div>

            <div className="mt-6 text-center">
              <button
                onClick={() => setShowLoginModal(false)}
                className="text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
