
import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function PostJob() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        company: "",
        location: "",
        description: "",
        salary: "",
        jobType: "Full-time"
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            await API.post("/jobs", formData, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            setMessage("Job posted successfully!");

            setTimeout(() => {
                navigate("/recruiter-dashboard");
            }, 1500);

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to post job"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">

                <h2>Post a New Job</h2>
                <p>Share a new opportunity with job seekers.</p>

                {message && (
                    <p style={{ textAlign: "center" }}>
                        {message}
                    </p>
                )}

                <form onSubmit={handleSubmit}>

                    <label>Job Title</label>
                    <input
                        type="text"
                        name="title"
                        placeholder="Enter job title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <label>Company Name</label>
                    <input
                        type="text"
                        name="company"
                        placeholder="Enter company name"
                        value={formData.company}
                        onChange={handleChange}
                        required
                    />

                    <label>Job Location</label>
                    <input
                        type="text"
                        name="location"
                        placeholder="Enter job location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                    />

                    <label>Job Description</label>
                    <textarea
                        name="description"
                        placeholder="Describe the job responsibilities and requirements"
                        value={formData.description}
                        onChange={handleChange}
                        rows="5"
                        required
                    />

                    <label>Salary</label>
                    <input
                        type="text"
                        name="salary"
                        placeholder="Enter salary (optional)"
                        value={formData.salary}
                        onChange={handleChange}
                    />

                    <label>Job Type</label>
                    <select
                        name="jobType"
                        value={formData.jobType}
                        onChange={handleChange}
                    >
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Internship">Internship</option>
                    </select>

                    <button type="submit" disabled={loading}>
                        {loading ? "Posting..." : "Publish Job"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default PostJob;
