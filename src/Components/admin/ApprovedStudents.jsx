import "./ApprovedStudents.css";

function ApprovedStudents({ approvedStudents }) {

    return (

        <div className="dashboard-card">

            <h2>Approved Students</h2>

            <table>

                <thead>

                    <tr>

                        <th>Name</th>

                        <th>Email</th>

                        <th>Course</th>

                        <th>Semester</th>

                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        approvedStudents.length === 0 ?

                        (

                            <tr>

                                <td colSpan="5">

                                    No Approved Students

                                </td>

                            </tr>

                        )

                        :

                        approvedStudents.map((student) => (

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

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default ApprovedStudents;