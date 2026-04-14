"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Briefcase, MapPin, Phone, Star, Loader2, AlertCircle } from "lucide-react"

export function TopWorkersSection() {
  const [workers, setWorkers] = useState<any[]>([])
  const [profession, setProfession] = useState("")
  const [location, setLocation] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const fetchWorkers = async () => {
    try {
      setLoading(true)
      setError("")
      
      let url = "http://localhost:5000/api/workers"

      if (profession || location) {
        url += `?profession=${profession}&location=${location}`
      }

      const res = await fetch(url)
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`)
      }
      
      const data = await res.json()

      // Ensure workers is always an array
      if (Array.isArray(data)) {
        setWorkers(data)
      } else if (data && typeof data === 'object') {
        // If API returns an object with workers property
        if (Array.isArray(data.workers)) {
          setWorkers(data.workers)
        } else {
          // If it's a single worker object, wrap it in array
          setWorkers([data])
        }
      } else {
        setWorkers([])
      }
      
    } catch (error) {
      console.error("Error fetching workers:", error)
      setError("Failed to load workers. Please try again.")
      setWorkers([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWorkers()
  }, [])

  // Safe rendering with array check
  const renderWorkers = () => {
    if (!Array.isArray(workers) || workers.length === 0) {
      return (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="col-span-full text-center py-12"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              <Briefcase className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">
              {error ? "Error Loading Workers" : "No Workers Available"}
            </h3>
            <p className="text-gray-600 max-w-md">
              {error || "There are currently no workers available. Please check back later."}
            </p>
            {!error && (
              <button
                onClick={fetchWorkers}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Refresh
              </button>
            )}
          </div>
        </motion.div>
      )
    }

    return workers.map((worker) => (
      <motion.div
        key={worker._id || Math.random()}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="border border-gray-200 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow bg-white"
      >
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                {worker.name || "Unknown Worker"}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <span className="text-sm text-gray-600">
                  {worker.rating ? `${worker.rating}/5` : "No rating"}
                </span>
              </div>
            </div>
            <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
              Available
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-gray-700">
              <Briefcase className="h-5 w-5 text-blue-500" />
              <span className="font-medium">{worker.profession || "Not specified"}</span>
            </div>
            
            <div className="flex items-center gap-3 text-gray-600">
              <MapPin className="h-5 w-5 text-red-500" />
              <span>{worker.location || "Location not specified"}</span>
            </div>
            
            <div className="flex items-center gap-3 text-gray-600">
              <Phone className="h-5 w-5 text-purple-500" />
              <span className="font-medium">{worker.phone || "Phone not available"}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">
                {worker.experience ? `${worker.experience} years experience` : "Experience not specified"}
              </span>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                Contact
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    ))
  }

  return (
    <section className="max-w-7xl mx-auto py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Top Rated Workers
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Connect with our most trusted and experienced professionals
        </p>
      </motion.div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-12 w-12 text-blue-600 animate-spin" />
            <p className="text-gray-600">Loading top workers...</p>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {renderWorkers()}
        </div>
      )}
    </section>
  )
}