import "./Notices.css";
import axios from "axios";
import { useEffect, useState } from "react";

function Notices() {

    const [notices, setNotices] = useState([]);

    useEffect(() => {

        fetchNotices();

    }, []);

    const fetchNotices = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/notices"
            );

            setNotices(res.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="events-page">

            <div className="events-overlay">

                <h1>College Notices</h1>

                <p>

                    Latest notices issued by MSITM Degree College.

                </p>

                <div className="events-container">

                    {

                        notices.map((notice) => (

                            <div
                                className="event-card"
                                key={notice._id}
                            >

                                <div className="event-content">

                                    <h2>

                                        {notice.title}

                                    </h2>

                                    <p>

                                        📅 {notice.date}

                                    </p>

                                    <p>

                                        {notice.description}

                                    </p>

                                </div>

                            </div>

                        ))

                    }

                </div>

            </div>

        </div>

    );

}

export default Notices;