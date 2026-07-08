import { useState } from "react";
import axios from "axios";

function NoticeForm({ loadNotices }) {

    const [notice, setNotice] = useState({
        title: "",
        description: "",
        date: ""
    });

    const handleChange = (e) => {

        setNotice({
            ...notice,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                "http://localhost:5000/api/notices/add",
                notice
            );

            alert(res.data.message);

            setNotice({
                title: "",
                description: "",
                date: ""
            });

            loadNotices();

        } catch (error) {

            console.log(error);

            alert("Failed To Add Notice");

        }

    };

    return (

        <div className="dashboard-card">

            <h2>Add Notice</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="title"
                    placeholder="Notice Title"
                    value={notice.title}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Notice Description"
                    value={notice.description}
                    onChange={handleChange}
                    required
                />

                <input
                    type="date"
                    name="date"
                    value={notice.date}
                    onChange={handleChange}
                    required
                />

                <button type="submit">

                    Add Notice

                </button>

            </form>

        </div>

    );

}

export default NoticeForm;