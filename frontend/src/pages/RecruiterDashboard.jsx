
import { useEffect, useState } from "react";
import API from "../services/api";

function RecruiterDashboard() {
    const [applications, setApplications] = useState([]);
    const [message, setMessage] = useState("Loading applications...");
    const [loading, setLoading] = useState(true);

    const fetchApplications = async () => {
        try {
            const response = await API.get("/applications/recruiter", {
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

    useEffect(() => {
        fetchApplications();
    }, []);

    const updateStatus = async (applicationId, status) => {
        try {
            await API.put(
                `/applications/${applicationId}/status`,
                { status },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            fetchApplications();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to update application status"
            );
        }
    };

    return (
        <div className="dashboard">

            <h2>Recruiter Dashboard</h2>

            <p>Manage job applications and review candidates.</p>

            <h3>Received Applications</h3>

            {loading && <p>{message}</p>}

            {!loading && message && <p>{message}</p>}

            {!loading && !message && applications.length === 0 && (
                <p>No applications received yet.</p>
            )}

            <div className="jobs-container">

                {applications.map((application) => (
                    <div className="job-card" key={application._id}>

                        <h3>
                            {application.job?.title || "Job unavailable"}
                        </h3>

                        <p>
                            <strong>Applicant:</strong>{" "}
                            {application.applicant?.name || "N/A"}
                        </p>

                        <p>
                            <strong>Email:</strong>{" "}
                            {application.applicant?.email || "N/A"}
                        </p>

                        <p>
                            <strong>Current Status:</strong>{" "}
                            {application.status}
                        </p>

                        <label>Update Application Status</label>

                        <select
                            value={application.status}
                            onChange={(e) =>
                                updateStatus(application._id, e.target.value)
                            }
                        >
                            <option value="Pending">Pending</option>
                            <option value="Reviewed">Reviewed</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Rejected">Rejected</option>
                        </select>

                        <p>
                            <a
                                href={`http://localhost:5000/uploads/${application.resume}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View Applicant Resume
                            </a>
                        </p>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default RecruiterDashboard;
