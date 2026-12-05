
import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function Jobs() {
    const [jobs, setJobs] = useState([]);
    const [message, setMessage] = useState("Loading jobs...");
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("");

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await API.get("/jobs");
                const data = response.data.jobs || response.data;

                setJobs(Array.isArray(data) ? data : []);
                setMessage("");
            } catch (error) {
                setMessage(
                    error.response?.data?.message ||
                    "Unable to load jobs. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    const filteredJobs = jobs.filter((job) => {
        const searchText = search.toLowerCase();
        const locationText = location.toLowerCase();

        const matchesSearch =
            job.title?.toLowerCase().includes(searchText) ||
            job.company?.toLowerCase().includes(searchText) ||
            job.description?.toLowerCase().includes(searchText);

        const matchesLocation =
            job.location?.toLowerCase().includes(locationText);

        return matchesSearch && matchesLocation;
    });

    return (
        <div className="nexora-jobs-page">

            {/* Page Introduction */}
            <section className="jobs-hero">
                <div className="jobs-hero-content">
                    <span className="jobs-eyebrow">
                        EXPLORE CAREER OPPORTUNITIES
                    </span>

                    <h1>
                        Find the work.
                        <span> Shape your future.</span>
                    </h1>

                    <p>
                        Discover opportunities that match your skills,
                        ambitions and the future you want to build.
                    </p>

                    <div className="jobs-stat">
                        <strong>{jobs.length}</strong>
                        <span>Opportunities available</span>
                    </div>
                </div>
            </section>

            {/* Search Area */}
            <section className="jobs-search-section">
                <div className="jobs-search-box">

                    <div className="jobs-search-field">
                        <label htmlFor="job-search">
                            Search opportunities
                        </label>

                        <input
                            id="job-search"
                            type="text"
                            placeholder="Job title, company or skill..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="jobs-search-field">
                        <label htmlFor="job-location">
                            Location
                        </label>

                        <input
                            id="job-location"
                            type="text"
                            placeholder="Enter city or location..."
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </div>

                    <button
                        type="button"
                        className="jobs-search-button"
                        onClick={() => {
                            setSearch(search.trim());
                            setLocation(location.trim());
                        }}
                    >
                        Search Jobs
                    </button>

                </div>
            </section>

            {/* Job Listings */}
            <section className="jobs-listing-section">

                <div className="jobs-listing-heading">
                    <div>
                        <span className="jobs-section-tag">
                            YOUR NEXT OPPORTUNITY
                        </span>

                        <h2>Available Positions</h2>
                    </div>

                    <span className="jobs-result-count">
                        {filteredJobs.length} jobs found
                    </span>
                </div>

                {loading && (
                    <div className="jobs-message">
                        {message}
                    </div>
                )}

                {!loading && message && (
                    <div className="jobs-message jobs-error">
                        {message}
                    </div>
                )}

                {!loading && !message && jobs.length === 0 && (
                    <div className="jobs-message">
                        No jobs available currently.
                    </div>
                )}

                {!loading && !message && jobs.length > 0 &&
                    filteredJobs.length === 0 && (
                    <div className="jobs-message">
                        No matching jobs found. Try another search.
                    </div>
                )}

                <div className="nexora-jobs-grid">

                    {filteredJobs.map((job) => (
                        <article className="nexora-job-card" key={job._id}>

                            <div className="job-card-top">
                                <div className="company-avatar">
                                    {job.company?.charAt(0)?.toUpperCase() || "N"}
                                </div>

                                <span className="job-type-badge">
                                    {job.jobType || "Job"}
                                </span>
                            </div>

                            <h3>{job.title}</h3>

                            <p className="job-company-name">
                                {job.company || "Company not specified"}
                            </p>

                            <div className="job-details">
                                <span>
                                    <span className="job-detail-icon">⌖</span>
                                    {job.location || "Location not specified"}
                                </span>

                                <span>
                                    <span className="job-detail-icon">₹</span>
                                    {job.salary || "Salary not specified"}
                                </span>
                            </div>

                            <div className="job-description">
                                <h4>About this role</h4>
                                <p>{job.description}</p>
                            </div>

                            <div className="job-card-footer">
                                <span>Take the next step</span>

                                <Link
                                    to={`/apply/${job._id}`}
                                    className="job-apply-button"
                                >
                                    Apply Now →
                                </Link>
                            </div>

                        </article>
                    ))}

                </div>
            </section>

        </div>
    );
}

export default Jobs;
