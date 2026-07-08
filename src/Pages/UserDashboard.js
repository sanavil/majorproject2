import "./UserDashboard.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function UserDashboard() {

    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [notices, setNotices] = useState([]);

    useEffect(() => {

        loadEvents();
        loadNotices();

    }, []);

    // ===========================
    // Load Events
    // ===========================

    const loadEvents = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/events"
            );

            setEvents(res.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    // ===========================
    // Load Notices
    // ===========================

    const loadNotices = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/notices"
            );

            setNotices(res.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    // ===========================
    // Logout
    // ===========================

    const handleLogout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("role");

        navigate("/login");

    };

    return (

        <div className="dashboard">

            {/* Sidebar */}

            <div className="sidebar">

                <h2 className="logo">

                    MSITM

                </h2>

                <ul>

                    <li>🏠 Dashboard</li>

                    <li>📢 Notices</li>

                    <li>🎉 Events</li>

                    <li>🖼 Gallery</li>

                    <li>⚙ Settings</li>

                </ul>

            </div>

            {/* Main */}

            <div className="main-content">

                <div className="topbar">

                    <h1>

                        Student Dashboard

                    </h1>

                    <button

                        className="logout-btn"

                        onClick={handleLogout}

                    >

                        Logout

                    </button>

                </div>

                {/* Cards */}

                <div className="cards">

                    <div className="card">

                        <h2>Total Events</h2>

                        <p>{events.length}</p>

                    </div>

                    <div className="card">

                        <h2>Total Notices</h2>

                        <p>{notices.length}</p>

                    </div>

                    <div className="card">

                        <h2>Status</h2>

                        <p>Approved</p>

                    </div>

                    <div className="card">

                        <h2>Welcome</h2>

                        <p>Student</p>

                    </div>

                </div>
                                {/* Latest Notices */}

                <div className="dashboard-section">

                    <h2>Latest Notices</h2>

                    {

                        notices.length === 0 ?

                        (

                            <p>No Notices Available</p>

                        )

                        :

                        notices.slice(0, 5).map((notice) => (

                            <div

                                className="notice-box"

                                key={notice._id}

                            >

                                <p>

                                    📢 {notice.title}

                                </p>

                                <p>

                                    {notice.description}

                                </p>

                                <span>

                                    {notice.date}

                                </span>

                            </div>

                        ))

                    }

                </div>

                {/* Latest Events */}

                <div className="dashboard-section">

                    <h2>Latest Events</h2>

                    {

                        events.length === 0 ?

                        (

                            <p>No Events Available</p>

                        )

                        :

                        events.slice(0, 5).map((event) => (

                            <div

                                className="event-box"

                                key={event._id}

                            >

                                <p>

                                    🎉 {event.title}

                                </p>

                                <p>

                                    📍 {event.location}

                                </p>

                                <span>

                                    {event.date}

                                </span>

                            </div>

                        ))

                    }

                </div>

            </div>

        </div>

    );

}

export default UserDashboard;