const express = require("express")
const router = express.Router()

const {
  registerUser,
  loginUser,
  loginWorker,
  registerWorker
} = require("../controllers/authController")

// Worker routes
router.post("/worker/login", loginWorker)
router.post("/worker/register", registerWorker)

// User routes
router.post("/user/register", registerUser)
router.post("/user/login", loginUser)

module.exports = router