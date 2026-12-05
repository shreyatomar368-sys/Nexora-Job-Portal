const express = require("express");
const router = express.Router();

const {
    applyForJob,
    getMyApplications,
    getRecruiterApplications,
    updateApplicationStatus
} = require("../controllers/applicationController");

const {
    protect,
    applicantOnly,
    recruiterOnly
} = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

// Applicant applies for a job
router.post(
    "/",
    protect,
    applicantOnly,
    upload.single("resume"),
    applyForJob
);

// Applicant views their applications
router.get(
    "/my",
    protect,
    applicantOnly,
    getMyApplications
);

// Recruiter views applications received
router.get(
    "/recruiter",
    protect,
    recruiterOnly,
    getRecruiterApplications
);

// Recruiter updates application status
router.put(
    "/:id/status",
    protect,
    recruiterOnly,
    updateApplicationStatus
);

module.exports = router;