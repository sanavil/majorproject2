import "./UserDashboard.css";
import UserSidebar from "../Components/user/UserSidebar";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function UserDashboard() {

    const navigate = useNavigate();

    const [activeMenu, setActiveMenu] = useState("Dashboard");

    const [events, setEvents] = useState([]);
    const [notices, setNotices] = useState([]);
    const [gallery, setGallery] = useState([]);

    useEffect(() => {

        loadEvents();
        loadNotices();
        loadGallery();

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

        } catch (error) {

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

        } catch (error) {

            console.log(error);

        }

    };

    const loadGallery = async () => {

    try {

        const res = await axios.get(
            "http://localhost:5000/api/gallery"
        );

        setGallery(res.data);

    } catch (error) {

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

            <UserSidebar
                activeMenu={activeMenu}
                setActiveMenu={setActiveMenu}
            />

            <div className="main-content">

                {activeMenu === "Dashboard" && (

                    <>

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

                    </>

                )}

                {activeMenu === "Notices" && (

                    <div className="dashboard-section">

                        <h2>Latest Notices</h2>

                        {

                            notices.length === 0 ?

                            (

                                <p>No Notices Available</p>

                            )

                            :

                            notices.map((notice) => (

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

                )}
                                {activeMenu === "Events" && (

                    <div className="dashboard-section">

                        <h2>Latest Events</h2>

                        {

                            events.length === 0 ?

                            (

                                <p>No Events Available</p>

                            )

                            :

                            events.map((event) => (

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

                )}

                {activeMenu === "Gallery" && (

    <div className="dashboard-section">

        <h2>College Gallery</h2>

        {
            gallery.length === 0 ? (

                <p>No Images Available</p>

            ) : (

                <div className="gallery-grid">

                    {gallery.map((item) => (

                        <div
                            className="gallery-card"
                            key={item._id}
                        >

                           <img
    src={`http://localhost:5000/uploads/${item.image}`}
    alt={item.title}
    className="gallery-image"
/>

                        </div>

                    ))}

                </div>

            )
        }

    </div>

)}

                {activeMenu === "Profile" && (

                    <div className="dashboard-section">

                        <h2>Student Profile</h2>

                        <div
                            style={{
                                marginTop: "20px",
                                lineHeight: "2",
                                fontSize: "18px"
                            }}
                        >

                            <p>
                                <strong>Status :</strong> Approved
                            </p>

                            <p>
                                <strong>Role :</strong> Student
                            </p>

                            <p>
                                <strong>Welcome to MSITM Degree College</strong>
                            </p>

                        </div>

                    </div>

                )}

            </div>

        </div>

    );

}

export default UserDashboard;