const express = require("express");
const router = express.Router();

const Worker = require("../models/Worker");

// Create worker
router.post("/", async (req, res) => {
  try {
    const worker = new Worker(req.body);
    await worker.save();
    res.json(worker);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all workers
// Get all workers
router.get("/", async (req, res) => {
  try {

    const { profession, location } = req.query

    let query = {}

    if(profession){
      query.profession = { $regex: profession, $options: "i" }
    }

    if(location){
      query.location = { $regex: location, $options: "i" }
    }

    const workers = await Worker.find(query).select("-password")

    res.json(workers)

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Get worker by ID
router.get("/:id", async (req, res) => {
  try {
    const worker = await Worker.findById(req.params.id).select("-password")
    res.json(worker);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Add review to worker
router.post("/:id/review", async (req, res) => {
  try {

    const { userName, rating, comment } = req.body

    const worker = await Worker.findById(req.params.id)

    if (!worker) {
      return res.status(404).json({ message: "Worker not found" })
    }

    worker.reviews.push({
      userName,
      rating,
      comment
    })

    // calculate average rating
    const total = worker.reviews.reduce((sum, r) => sum + r.rating, 0)

    worker.rating = total / worker.reviews.length

    await worker.save()

    res.json(worker)

  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

module.exports = router;