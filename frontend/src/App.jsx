import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Jobs from "./pages/Jobs";
import ApplyJob from "./pages/ApplyJob";
import ApplicantDashboard from "./pages/ApplicantDashboard";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import PostJob from "./pages/PostJob";

import "./App.css";

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/register" element={<Register />} />

                <Route path="/login" element={<Login />} />

                <Route path="/jobs" element={<Jobs />} />

                <Route path="/apply/:id" element={<ApplyJob />} />

                <Route
                    path="/applicant-dashboard"
                    element={<ApplicantDashboard />}
                />

                <Route
                    path="/recruiter-dashboard"
                    element={<RecruiterDashboard />}
                />

                <Route path="/post-job" element={<PostJob />} />
            </Routes>
        </>
    );
}

export default App;