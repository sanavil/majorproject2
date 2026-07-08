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

        <h1>College Events</h1>

        <p>
          Explore upcoming events, workshops, cultural
          programs and activities happening at MSITM Degree College.
        </p>

        <div className="events-container">

          {events.map((event, index) => (

            <div className="event-card" key={index}>

             <img
  src={`http://localhost:5000/uploads/${event.image}`}
  alt="event"
/>

              <div className="event-content">

                <h2>{event.title}</h2>

                <p>📅 {event.date}</p>

                <p>📍 {event.location}</p>

                <p>{event.description}</p>

                <button>
                  View Details
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Events;