import "./PendingStudents.css";

function PendingStudents({

    pendingStudents,

    approveStudent,

    rejectStudent

}) {

    return (

        <div className="dashboard-card">

            <h2>Pending Students</h2>

            <table>

                <thead>

                    <tr>

                        <th>Name</th>

                        <th>Email</th>

                        <th>Course</th>

                        <th>Semester</th>

                        <th>Status</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        pendingStudents.length === 0 ?

                        (

                            <tr>

                                <td colSpan="6">

                                    No Pending Students

                                </td>

                            </tr>

                        )

                        :

                        pendingStudents.map((student) => (

                            <tr key={student._id}>

                                <td>

                                    {student.firstName} {student.lastName}

                                </td>

                                <td>

                                    {student.email}

                                </td>

                                <td>

                                    {student.course}

                                </td>

                                <td>

                                    {student.semester}

                                </td>

                                <td>

                                    {student.approvalStatus}

                                </td>

                                <td>

                                    <button

                                        className="approve-btn"

                                        onClick={() => approveStudent(student._id)}

                                    >

                                        Approve

                                    </button>

                                    <button

                                        className="reject-btn"

                                        onClick={() => rejectStudent(student._id)}

                                    >

                                        Reject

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

export default PendingStudents;