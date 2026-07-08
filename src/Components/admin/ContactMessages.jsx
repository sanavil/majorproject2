import "./ContactMessages.css";

function ContactMessages({ contacts }) {
  return (
    <div className="contact-messages">

      <h2>Contact Messages</h2>

      <table>

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Subject</th>
            <th>Message</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>

          {contacts.length === 0 ? (

            <tr>
              <td colSpan="5" className="no-data">
                No Contact Messages Found
              </td>
            </tr>

          ) : (

            contacts.map((contact) => (

              <tr key={contact._id}>

                <td>{contact.name}</td>

                <td>{contact.email}</td>

                <td>{contact.subject}</td>

                <td>{contact.message}</td>

                <td>
                  {new Date(contact.createdAt).toLocaleDateString()}
                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}

export default ContactMessages;