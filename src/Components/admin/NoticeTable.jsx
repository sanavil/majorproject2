import axios from "axios";

function NoticeTable({ notices, loadNotices }) {

    const deleteNotice = async (id) => {

        if (!window.confirm("Delete this Notice?")) return;

        try {

            const res = await axios.delete(

                `http://localhost:5000/api/notices/${id}`

            );

            alert(res.data.message);

            loadNotices();

        }

        catch (error) {

            console.log(error);

            alert("Delete Failed");

        }

    };

    return (

        <div className="dashboard-card">

            <h2>All Notices</h2>

            <table>

                <thead>

                    <tr>

                        <th>Title</th>

                        <th>Date</th>

                        <th>Description</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        notices.length === 0 ?

                        (

                            <tr>

                                <td colSpan="4">

                                    No Notices Available

                                </td>

                            </tr>

                        )

                        :

                        notices.map((notice) => (

                            <tr key={notice._id}>

                                <td>{notice.title}</td>

                                <td>{notice.date}</td>

                                <td>{notice.description}</td>

                                <td>

                                    <button
                                        className="delete-btn"
                                        onClick={() => deleteNotice(notice._id)}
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

export default NoticeTable;
