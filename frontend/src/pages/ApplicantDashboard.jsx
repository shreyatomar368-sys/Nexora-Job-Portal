
import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function ApplicantDashboard() {
    const [applications, setApplications] = useState([]);
    const [message, setMessage] = useState("Loading applications...");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const response = await API.get("/applications/my", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                });

                setApplications(response.data.applications);
                setMessage("");

            } catch (error) {
                setMessage(
                    error.response?.data?.message ||
                    "Unable to load applications"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchApplications();
    }, []);

    return (
        <div className="dashboard">

            <h2>Applicant Dashboard</h2>

            <p>Welcome! Track the progress of your job applications here.</p>

            <Link to="/jobs" className="btn-primary">
                Browse More Jobs
            </Link>

            <h3>My Applications</h3>

            {loading && <p>{message}</p>}

            {!loading && message && <p>{message}</p>}

            {!loading && !message && applications.length === 0 && (
                <p>You haven't applied for any jobs yet.</p>
            )}

            <div className="jobs-container">

                {applications.map((application) => (
                    <div className="job-card" key={application._id}>

                        <h3>
                            {application.job?.title || "Job unavailable"}
                        </h3>

                        <p>
                            <strong>Company:</strong>{" "}
                            {application.job?.company || "N/A"}
                        </p>

                        <p>
                            <strong>Location:</strong>{" "}
                            {application.job?.location || "N/A"}
                        </p>

                        <p>
                            <strong>Application Status:</strong>{" "}
                            {application.status}
                        </p>

                        <p>
                            <strong>Applied On:</strong>{" "}
                            {new Date(application.createdAt).toLocaleDateString()}
                        </p>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default ApplicantDashboard;
