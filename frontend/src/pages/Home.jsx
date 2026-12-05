
import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="home-page">

            <section className="nexora-hero">
                <div className="nexora-hero-layout">

                    <div className="nexora-hero-copy">
                        <span className="nexora-hero-tag">
                            YOUR NEXT CHAPTER STARTS HERE
                        </span>

                        <h1>
                            Discover Opportunities.
                            <span>Build Your Future.</span>
                        </h1>

                        <p>
                            Find the right opportunities, connect with
                            talented recruiters, and take the next step
                            towards a career you love.
                        </p>

                        <div className="nexora-hero-buttons">
                            <Link to="/jobs" className="btn-primary">
                                Explore Jobs →
                            </Link>

                            <Link to="/register" className="btn-secondary">
                                Get Started
                            </Link>
                        </div>

                        <div className="nexora-hero-note">
                            <span></span>
                            One platform. Endless possibilities.
                        </div>
                    </div>

                    <div className="nexora-hero-art">
                        <div className="nexora-art-glow"></div>

                        <div className="nexora-logo-frame">
                            <img
                                src="/nexora-logo.webp"
                                alt="Nexora Logo"
                            />
                        </div>

                        <span className="nexora-art-caption">
                            ✦ MOVE FORWARD WITH NEXORA
                        </span>
                    </div>

                </div>
            </section>

            <section className="nexora-features">
                <div className="nexora-features-heading">
                    <span>WHAT YOU CAN DO</span>
                    <h2>Your Career Journey, Simplified.</h2>
                    <p>
                        Everything you need to discover opportunities
                        and connect with the right people.
                    </p>
                </div>

                <div className="nexora-feature-grid">

                    <div className="nexora-feature-card">
                        <div className="nexora-feature-icon">⌕</div>
                        <h3>Discover Opportunities</h3>
                        <p>
                            Explore job openings and find opportunities
                            that match your interests and skills.
                        </p>
                    </div>

                    <div className="nexora-feature-card">
                        <div className="nexora-feature-icon">↗</div>
                        <h3>Apply with Confidence</h3>
                        <p>
                            Submit your applications and share your
                            resume with recruiters through one platform.
                        </p>
                    </div>

                    <div className="nexora-feature-card">
                        <div className="nexora-feature-icon">◇</div>
                        <h3>Connect with Talent</h3>
                        <p>
                            Recruiters can publish job openings and
                            manage applications from candidates.
                        </p>
                    </div>

                </div>
            </section>

        </div>
    );
}

export default Home;
