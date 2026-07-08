import axios from "axios";
import "./EventTable.css";

function EventTable({ events, loadEvents }) {

    const deleteEvent = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this event?"
        );

        if (!confirmDelete) return;

        try {

            const res = await axios.delete(
                `http://localhost:5000/api/events/${id}`
            );

            alert(res.data.message);

            loadEvents();

        } catch (error) {

            console.log(error);

            alert("Failed to Delete Event");

        }

    };

    const editEvent = (event) => {

        alert(
            `Edit module will be added next.\n\nSelected Event:\n${event.title}`
        );

    };

    return (

        <div className="dashboard-card">

            <h2>All Events</h2>

            <table>

                <thead>

                    <tr>

                        <th>Title</th>

                        <th>Date</th>

                        <th>Location</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        events.length === 0 ?

                        (

                            <tr>

                                <td colSpan="4">

                                    No Events Available

                                </td>

                            </tr>

                        )

                        :

                        events.map((event) => (

                            <tr key={event._id}>

                                <td>{event.title}</td>

                                <td>
                                    {new Date(event.date).toLocaleDateString()}
                                </td>

                                <td>{event.location}</td>

                                <td>

                                    <button
                                        className="edit-btn"
                                        onClick={() => editEvent(event)}
                                    >

                                        Edit

                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => deleteEvent(event._id)}
                                    >

                                        Delete

                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default EventTable;