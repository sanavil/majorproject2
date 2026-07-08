import "./Events.css";
import axios from "axios";
import { useEffect, useState } from "react";

function Events() {

  const [events, setEvents] = useState([]);

  useEffect(() => {

    fetchEvents();

  }, []);

  const fetchEvents = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/events"
      );

      setEvents(res.data);

    } catch (error) {

      console.log(error);
    }
  };

 return (

    <div className="events-page">

        <div className="events-overlay">

            <p>
Stay updated with all college activities, workshops,
seminars, sports and cultural programs.
</p>

            <p>
                Explore upcoming events, workshops, cultural
                programs and activities happening at MSITM Degree College.
            </p>

            <div className="events-container">

                {
                    events.length === 0 ?

                    (

                        <h2 className="no-event">

                            No Events Available

                        </h2>

                    )

                    :

                    events.map((event) => (

                        <div
                            className="event-card"
                            key={event._id}
                        >

                            <img
                                src={`http://localhost:5000/uploads/${event.image}`}
                                alt={event.title}
                            />

                            <div className="event-content">

                                <h2>{event.title}</h2>

                                <p>📅 {event.date}</p>

                                <p>📍 {event.location}</p>

                                <p>{event.description}</p>

                            </div>

                        </div>

                    ))

                }

            </div>

        </div>

    </div>

);
}

export default Events;