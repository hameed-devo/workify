"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, MapPin, Briefcase, Star, Phone, Calendar, AlertCircle, Loader2 } from "lucide-react"
import Link from "next/link"

export default function SearchWorkers() {
  const [profession, setProfession] = useState("")
  const [location, setLocation] = useState("")
  const [workers, setWorkers] = useState<any[]>([])
  const [showForm, setShowForm] = useState(false)
  const [selectedWorker, setSelectedWorker] = useState<any>(null)
  const [searched, setSearched] = useState(false)
  const [loading, setLoading] = useState(false)

  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [problem, setProblem] = useState("")
  const [date, setDate] = useState("")
  const [dateError, setDateError] = useState("")

  // Get today's date in YYYY-MM-DD format for min attribute
  const getTodayDate = () => {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const day = String(today.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  // Validate date is not in the past
  const validateDate = (selectedDate: string) => {
    if (!selectedDate) return ""
    
    const selected = new Date(selectedDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0) // Set to start of day for comparison
    
    if (selected < today) {
      return "Please select a valid future date and time"
    }
    return ""
  }

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedDate = e.target.value
    setDate(selectedDate)
    setDateError(validateDate(selectedDate))
  }

  const searchWorkers = async () => {
    if (!profession && !location) {
      alert("Please enter profession or location to search")
      return
    }

    setLoading(true)
    try {
      const res = await fetch(
        `http://localhost:5000/api/workers?profession=${profession}&location=${location}`
      )
      const data = await res.json()
      setWorkers(Array.isArray(data) ? data : [])
      setSearched(true)
    } catch (error) {
      console.error("Error searching workers:", error)
      setWorkers([])
    } finally {
      setLoading(false)
    }
  }

  const submitBooking = async () => {
    const userId = localStorage.getItem("userId")
    const token = localStorage.getItem("token")

    if (!userId || !token) {
      alert("Please login to create a booking")
      return
    }

    // Validate date before submission
    const dateValidationError = validateDate(date)
    if (dateValidationError) {
      setDateError(dateValidationError)
      return
    }

    if (!name || !phone || !problem || !date) {
      alert("Please fill in all fields")
      return
    }

    try {
      const res = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          workerId: selectedWorker?._id,
          userId: userId,
          userName: name,
          userPhone: phone,
          date: date,
          problem: problem
        })
      })

      const data = await res.json()

      if (res.ok) {
        alert("Booking Created Successfully!")
        setName("")
        setPhone("")
        setProblem("")
        setDate("")
        setDateError("")
        setShowForm(false)
      } else {
        alert(data.message || "Failed to create booking")
      }
    } catch (error) {
      alert("Error creating booking. Please try again.")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Find Professional Workers
          </h1>
          <p className="text-lg text-gray-600">
            Connect with skilled professionals in your area
          </p>
        </motion.div>

        {/* Search Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="relative">
              <Briefcase className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                placeholder="Profession (e.g., Electrician, Plumber)"
                value={profession}
                onChange={(e) => setProfession(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-gray-700 placeholder-gray-400"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                placeholder="Location (e.g., New York, California)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-gray-700 placeholder-gray-400"
              />
            </div>
          </div>
          <button
            onClick={searchWorkers}
            disabled={loading || (!profession && !location)}
            className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Searching Workers...
              </>
            ) : (
              <>
                <Search className="h-5 w-5" />
                Search Workers
              </>
            )}
          </button>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        )}

        {/* Results Section */}
        {!loading && searched && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {Array.isArray(workers) && workers.length === 0 ? (
              <div className="text-center py-16">
                <AlertCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No Workers Found
                </h3>
                <p className="text-gray-500">
                  Try adjusting your search criteria or browse different locations
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Array.isArray(workers) && workers.map((worker: any, index) => (
                  <motion.div
                    key={worker._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                  >
                    {/* Worker Card Header */}
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-white mb-2">
                            {worker.name}
                          </h3>
                          <div className="flex items-center gap-2">
                            <Star className="h-4 w-4 text-yellow-300 fill-current" />
                            <span className="text-white font-medium">
                              {worker.rating?.toFixed(1) || "New"}
                            </span>
                            {worker.rating && (
                              <span className="text-white/80 text-sm">
                                ({worker.reviews?.length || 0} reviews)
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1">
                          <span className="text-white text-sm font-medium">
                            Available
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Worker Details */}
                    <div className="p-6">
                      <div className="space-y-4 mb-6">
                        <div className="flex items-center gap-3 text-gray-700">
                          <Briefcase className="h-5 w-5 text-blue-500" />
                          <span className="font-medium">{worker.profession}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600">
                          <Calendar className="h-5 w-5 text-green-500" />
                          <span>{worker.experience} years experience</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600">
                          <MapPin className="h-5 w-5 text-red-500" />
                          <span>{worker.location}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600">
                          <Phone className="h-5 w-5 text-purple-500" />
                          <span>{worker.phone}</span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <Link
                          href={`/worker/${worker._id}`}
                          className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium text-center"
                        >
                          View Profile
                        </Link>
                        <button
                          onClick={() => {
                            setSelectedWorker(worker)
                            setShowForm(true)
                          }}
                          className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all font-medium"
                        >
                          Hire Worker
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Booking Modal */}
        {showForm && selectedWorker && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md"
            >
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-t-2xl">
                <h2 className="text-2xl font-bold text-white">
                  Book {selectedWorker.name}
                </h2>
                <p className="text-white/80 mt-1">
                  {selectedWorker.profession} • {selectedWorker.location}
                </p>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Problem Description
                  </label>
                  <textarea
                    placeholder="Describe the work you need done"
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors resize-none"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={handleDateChange}
                    min={getTodayDate()}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:border-blue-500 focus:outline-none transition-colors ${
                      dateError 
                        ? 'border-red-500 focus:border-red-500' 
                        : 'border-gray-200'
                    }`}
                  />
                  {dateError && (
                    <div className="flex items-center gap-2 mt-2 text-red-600 text-sm">
                      <AlertCircle className="h-4 w-4" />
                      <span>{dateError}</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={submitBooking}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all font-medium"
                  >
                    Confirm Booking
                  </button>
                  <button
                    onClick={() => setShowForm(false)}
                    className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}