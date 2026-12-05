
const express = require("express");
const router = express.Router();

const {
    createJob,
    getAllJobs
} = require("../controllers/jobController");

const {
    protect,
    recruiterOnly
} = require("../middleware/authMiddleware");

// Get all jobs
router.get("/", getAllJobs);

// Recruiter-only job posting
router.post("/", protect, recruiterOnly, createJob);

module.exports = router;
