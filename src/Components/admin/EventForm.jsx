import { useState } from "react";
import axios from "axios";
import "./EventForm.css";

function EventForm({ loadEvents }) {

    const initialState = {

        title: "",
        description: "",
        date: "",
        location: "",
        image: null

    };

    const [eventData, setEventData] = useState(initialState);

    const [imageName, setImageName] = useState("");

    const handleChange = (e) => {

        const { name, value, files } = e.target;

        if (name === "image") {

            setEventData({

                ...eventData,

                image: files[0]

            });

            setImageName(files[0] ? files[0].name : "");

        }

        else {

            setEventData({

                ...eventData,

                [name]: value

            });

        }

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const formData = new FormData();

            formData.append("title", eventData.title);
            formData.append("description", eventData.description);
            formData.append("date", eventData.date);
            formData.append("location", eventData.location);

            if (eventData.image) {

                formData.append("image", eventData.image);

            }

            const res = await axios.post(

                "http://localhost:5000/api/events/add",

                formData

            );

            alert(res.data.message);

            setEventData(initialState);

            setImageName("");

            e.target.reset();

            loadEvents();

        }

        catch (error) {

            console.log(error);

            alert(

                error.response?.data?.message ||

                "Unable to Add Event"

            );

        }

    };

    return (

        <div className="dashboard-card">

            <h2>Add New Event</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="title"
                    placeholder="Event Title"
                    value={eventData.title}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Event Description"
                    value={eventData.description}
                    onChange={handleChange}
                    required
                />

                <input
                    type="date"
                    name="date"
                    value={eventData.date}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="location"
                    placeholder="Event Location"
                    value={eventData.location}
                    onChange={handleChange}
                    required
                />

                <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleChange}
                />

                {

                    imageName &&

                    <p>

                        Selected File :

                        <strong> {imageName}</strong>

                    </p>

                }

                <button type="submit">

                    Add Event

                </button>

            </form>

        </div>

    );

}

export default EventForm;