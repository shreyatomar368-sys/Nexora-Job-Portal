const Application = require("../models/Application");
const Job = require("../models/Job");

// Apply for a job
const applyForJob = async (req, res) => {
    try {
        const { jobId, coverLetter } = req.body;

        if (!jobId) {
            return res.status(400).json({
                message: "Job ID is required"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload your resume"
            });
        }

        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        const existingApplication = await Application.findOne({
            job: jobId,
            applicant: req.user._id
        });

        if (existingApplication) {
            return res.status(400).json({
                message: "You have already applied for this job"
            });
        }

        const application = await Application.create({
            job: jobId,
            applicant: req.user._id,
            resume: req.file.filename,
            coverLetter
        });

        res.status(201).json({
            message: "Job application submitted successfully",
            application
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: "You have already applied for this job"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};

// Get applicant's applications
const getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            applicant: req.user._id
        })
            .populate("job")
            .sort({ createdAt: -1 });

        res.status(200).json({
            applications
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get applications for recruiter's jobs
const getRecruiterApplications = async (req, res) => {
    try {
        const recruiterJobs = await Job.find({
            recruiter: req.user._id
        }).select("_id");

        const jobIds = recruiterJobs.map(job => job._id);

        const applications = await Application.find({
            job: { $in: jobIds }
        })
            .populate("job")
            .populate("applicant", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            applications
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update application status
const updateApplicationStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "Pending",
            "Reviewed",
            "Shortlisted",
            "Rejected"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid application status"
            });
        }

        const application = await Application.findById(req.params.id);

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        const job = await Job.findOne({
            _id: application.job,
            recruiter: req.user._id
        });

        if (!job) {
            return res.status(403).json({
                message: "You cannot manage this application"
            });
        }

        application.status = status;
        await application.save();

        res.status(200).json({
            message: "Application status updated successfully",
            application
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    applyForJob,
    getMyApplications,
    getRecruiterApplications,
    updateApplicationStatus
};
