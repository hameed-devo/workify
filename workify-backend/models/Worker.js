const mongoose = require("mongoose")

const workerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  profession: {
    type: String,
    required: true
  },

  experience: {
    type: Number,
    required: true
  },

  location: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    required: true
  },

  rating: {
    type: Number,
    default: 0
  },

  reviews: [
    {
      userName: String,
      rating: Number,
      comment: String,
      createdAt: {
        type: Date,
        default: Date.now
      }
    }
  ],

  createdAt: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model("Worker", workerSchema)