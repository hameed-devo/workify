"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { motion } from "framer-motion"
import { 
  Briefcase, 
  MapPin, 
  Phone, 
  Star, 
  Calendar, 
  MessageSquare, 
  User,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react"

export default function WorkerProfile() {
  const { id } = useParams()
  const [worker, setWorker] = useState<any>(null)
  const [showBooking, setShowBooking] = useState(false)
  const [loading, setLoading] = useState(true)

  // Review states
  const [userName, setUserName] = useState("")
  const [rating, setRating] = useState("")
  const [comment, setComment] = useState("")
  const [submittingReview, setSubmittingReview] = useState(false)

  // Booking states
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [problem, setProblem] = useState("")
  const [date, setDate] = useState("")
  const [dateError, setDateError] = useState("")
  const [submittingBooking, setSubmittingBooking] = useState(false)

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

  useEffect(() => {
    const fetchWorker = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/workers/${id}`)
        const data = await res.json()
        setWorker(data)
      } catch (error) {
        console.error("Error fetching worker:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchWorker()
  }, [id])

  const submitReview = async () => {
    if (!userName || !rating || !comment) {
      alert("Please fill all review fields")
      return
    }

    setSubmittingReview(true)
    try {
      await fetch(`http://localhost:5000/api/workers/${id}/review`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userName,
          rating: Number(rating),
          comment
        })
      })

      alert("Review submitted!")
      setUserName("")
      setRating("")
      setComment("")
      
      // Refresh worker data to show new review
      const res = await fetch(`http://localhost:5000/api/workers/${id}`)
      const data = await res.json()
      setWorker(data)
    } catch (error) {
      alert("Error submitting review. Please try again.")
    } finally {
      setSubmittingReview(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!worker) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Worker Not Found</h2>
          <p className="text-gray-500">The worker profile you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <User className="h-12 w-12 text-white" />
              </div>
              <div className="text-center md:text-left flex-1">
                <h1 className="text-3xl font-bold text-white mb-2">{worker.name}</h1>
                <p className="text-xl text-white/90 mb-4">{worker.profession}</p>
                <div className="flex items-center justify-center md:justify-start gap-6 text-white">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-300 fill-current" />
                    <span className="font-semibold">{worker.rating?.toFixed(1) || "New"}</span>
                    <span className="text-white/80">({worker.reviews?.length || 0} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    <span>{worker.experience} years</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    <span>{worker.location}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-center">
                  <p className="text-white text-sm">Response Rate</p>
                  <p className="text-white font-bold">95%</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-center">
                  <p className="text-white text-sm">Jobs Completed</p>
                  <p className="text-white font-bold">{worker.reviews?.length || 0}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">About {worker.name}</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Briefcase className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="text-sm text-gray-500">Profession</p>
                      <p className="font-semibold text-gray-900">{worker.profession}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="text-sm text-gray-500">Experience</p>
                      <p className="font-semibold text-gray-900">{worker.experience} years</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-red-500" />
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-semibold text-gray-900">{worker.location}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-purple-500" />
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-semibold text-gray-900">{worker.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <div>
                      <p className="text-sm text-gray-500">Rating</p>
                      <p className="font-semibold text-gray-900">{worker.rating?.toFixed(1) || "Not rated"}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="text-sm text-gray-500">Status</p>
                      <p className="font-semibold text-gray-900">Available</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Reviews Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
              
              {worker.reviews?.length === 0 ? (
                <div className="text-center py-8">
                  <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No reviews yet. Be the first to review!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {worker.reviews?.map((review: any, index: number) => (
                    <div key={index} className="border-l-4 border-blue-500 pl-6 py-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900">{review.userName}</h4>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Leave Review Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Leave a Review</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                  <input
                    placeholder="Enter your name"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                  >
                    <option value="">Select Rating</option>
                    <option value="5">5 - Excellent</option>
                    <option value="4">4 - Good</option>
                    <option value="3">3 - Average</option>
                    <option value="2">2 - Below Average</option>
                    <option value="1">1 - Poor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Comment</label>
                  <textarea
                    placeholder="Share your experience with this worker..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors resize-none"
                    rows={4}
                  />
                </div>
                <button
                  onClick={submitReview}
                  disabled={submittingReview}
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submittingReview ? "Submitting Review..." : "Submit Review"}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Hire Worker Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-xl p-8 sticky top-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Hire {worker.name}</h3>
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Hourly Rate</span>
                  <span className="font-bold text-gray-900">$25/hr</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Availability</span>
                  <span className="font-bold text-green-600">Available</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Response Time</span>
                  <span className="font-bold text-gray-900">Within 1 hour</span>
                </div>
              </div>
              <button
                onClick={() => setShowBooking(true)}
                className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all font-semibold text-lg"
              >
                Book Now
              </button>
            </motion.div>
          </div>
        </div>

        {/* Booking Modal */}
        {showBooking && (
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
                  Book {worker.name}
                </h2>
                <p className="text-white/80 mt-1">
                  {worker.profession} • {worker.location}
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
                    placeholder="Describe the work you need done..."
                    value={problem}
    </div>
  ) : (
    <div className="space-y-4">
      {worker.reviews?.map((review: any, index: number) => (
        <div key={index} className="border-l-4 border-blue-500 pl-6 py-4 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-gray-900">{review.userName}</h4>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
          <p className="text-gray-700">{review.comment}</p>
        </div>
      ))}
    </div>
  )}
</motion.div>

{/* Leave Review Section */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.3 }}
  className="bg-white rounded-2xl shadow-xl p-8"
>
  <h2 className="text-2xl font-bold text-gray-900 mb-6">Leave a Review</h2>
  <div className="space-y-4">
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
      <input
        placeholder="Enter your name"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
      <select
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
      >
        <option value="">Select Rating</option>
        <option value="5">5 - Excellent</option>
        <option value="4">4 - Good</option>
        <option value="3">3 - Average</option>
        <option value="2">2 - Below Average</option>
        <option value="1">1 - Poor</option>
      </select>
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Comment</label>
      <textarea
        placeholder="Share your experience with this worker..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors resize-none"
        rows={4}
      />
    </div>
    <button
      onClick={submitReview}
      disabled={submittingReview}
      className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {submittingReview ? "Submitting Review..." : "Submit Review"}
    </button>
  </div>
</motion.div>

{/* Sidebar */}
<div className="space-y-8">
  {/* Hire Worker Card */}
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.2 }}
    className="bg-white rounded-2xl shadow-xl p-8 sticky top-8"
  >
    <h3 className="text-2xl font-bold text-gray-900 mb-6">Hire {worker.name}</h3>
    <div className="space-y-4 mb-6">
      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
        <span className="text-gray-600">Hourly Rate</span>
        <span className="font-bold text-gray-900">$25/hr</span>
      </div>
      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
        <span className="text-gray-600">Availability</span>
        <span className="font-bold text-green-600">Available</span>
      </div>
      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
        <span className="text-gray-600">Response Time</span>
        <span className="font-bold text-gray-900">Within 1 hour</span>
      </div>
    </div>
    <button
      onClick={() => setShowBooking(true)}
      className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all font-semibold text-lg"
    >
      Book Now
    </button>
  </motion.div>
</div>
</div>

{/* Booking Modal */}
{showBooking && (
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
          Book {worker.name}
        </h2>
        <p className="text-white/80 mt-1">
          {worker.profession} • {worker.location}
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
            placeholder="Describe the work you need done..."
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors resize-none"
            rows={3}
          />
        </div>
        <div className="flex gap-3 pt-4">
          <button
            onClick={async () => {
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

              setSubmittingBooking(true)
              try {
                const res = await fetch("http://localhost:5000/api/bookings", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                  },
                  body: JSON.stringify({
                    workerId: worker._id,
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
                  setShowBooking(false)
                  setName("")
                  setPhone("")
                  setProblem("")
                  setDate("")
                  setDateError("")
                } else {
                  alert(data.message || "Failed to create booking")
                }
              } catch (error) {
                alert("Error creating booking. Please try again.")
              } finally {
                setSubmittingBooking(false)
              }
            }}
            disabled={submittingBooking}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submittingBooking ? "Creating Booking..." : "Confirm Booking"}
          </button>
          <button
            onClick={() => setShowBooking(false)}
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
</div>