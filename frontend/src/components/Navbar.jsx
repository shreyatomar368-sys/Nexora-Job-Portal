
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    const closeMenu = () => setMenuOpen(false);

    const isActive = (path) =>
        location.pathname === path ? "active" : "";

    return (
        <nav className="navbar">
            <div className="nav-container">

                <Link to="/" className="brand" onClick={closeMenu}>
                    <img
                        src="/nexora-logo.webp"
                        alt="Nexora Logo"
                        className="brand-logo"
                    />
                    <span className="brand-name">NEXORA</span>
                </Link>

                <button
                    type="button"
                    className="menu-toggle"
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <div className={`nav-links ${menuOpen ? "menu-open" : ""}`}>
                    <Link
                        to="/"
                        className={isActive("/")}
                        onClick={closeMenu}
                    >
                        Home
                    </Link>

                    <Link
                        to="/jobs"
                        className={isActive("/jobs")}
                        onClick={closeMenu}
                    >
                        Browse Jobs
                    </Link>

                    <Link
                        to="/post-job"
                        className={isActive("/post-job")}
                        onClick={closeMenu}
                    >
                        Post Job
                    </Link>

                    <Link
                        to="/login"
                        className={isActive("/login")}
                        onClick={closeMenu}
                    >
                        Login
                    </Link>

                    <Link
                        to="/register"
                        className={`nav-register ${isActive("/register")}`}
                        onClick={closeMenu}
                    >
                        Get Started
                    </Link>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;
