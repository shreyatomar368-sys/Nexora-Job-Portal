
const Job = require("../models/Job");

// Create Job
const createJob = async (req, res) => {
    try {
        const {
            title,
            company,
            location,
            description,
            salary,
            jobType
        } = req.body;

        if (!title || !company || !location || !description || !jobType) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        const job = await Job.create({
            title,
            company,
            location,
            description,
            salary,
            jobType,
            recruiter: req.user._id
        });

        res.status(201).json({
            message: "Job posted successfully",
            job
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get All Jobs
const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find()
            .populate("recruiter", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: jobs.length,
            jobs
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createJob,
    getAllJobs
};
