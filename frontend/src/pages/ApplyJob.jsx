
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function ApplyJob() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [coverLetter, setCoverLetter] = useState("");
    const [resume, setResume] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!resume) {
            setMessage("Please select your resume");
            return;
        }

        if (resume.size > 5 * 1024 * 1024) {
            setMessage("Resume must be smaller than 5 MB");
            return;
        }

        const formData = new FormData();

        formData.append("jobId", id);
        formData.append("coverLetter", coverLetter);
        formData.append("resume", resume);

        try {
            setLoading(true);
            setMessage("");

            await API.post("/applications", formData, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            setMessage("Application submitted successfully!");

            setTimeout(() => {
                navigate("/applicant-dashboard");
            }, 1500);

        } catch (error) {
            console.error("Application Error:", error);

            setMessage(
                error.response?.data?.message ||
                "Application submission failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">

                <h2>Apply for Job</h2>

                <p>
                    Complete the form below to submit your application.
                </p>

                {message && (
                    <p style={{ textAlign: "center" }} role="alert">
                        {message}
                    </p>
                )}

                <form onSubmit={handleSubmit}>

                    <label htmlFor="coverLetter">
                        Cover Letter
                    </label>

                    <textarea
                        id="coverLetter"
                        name="coverLetter"
                        placeholder="Introduce yourself and explain why you are suitable for this job."
                        value={coverLetter}
                        onChange={(e) => setCoverLetter(e.target.value)}
                        rows="6"
                    />

                    <label htmlFor="resume">
                        Upload Your Resume
                    </label>

                    <input
                        id="resume"
                        name="resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => setResume(e.target.files[0] || null)}
                        required
                    />

                    <p>
                        Accepted formats: PDF, DOC, DOCX.
                        Maximum size: 5 MB.
                    </p>

                    <button type="submit" disabled={loading}>
                        {loading ? "Submitting..." : "Submit Application"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default ApplyJob;
