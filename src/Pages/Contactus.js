import "./Contactus.css";
import axios from "axios";
import { useState } from "react";

function Contactus() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/contact",
        formData
      );

      alert(res.data.message);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (error) {
      console.log(error);

      alert("Failed to send message");
    }
  };

  return (
    <div className="contact-section">

      <div className="contact-header">

        <h1>Contact Us</h1>

        <div className="contact-line"></div>

        <p>
          Feel free to contact MSITM Degree College for
          admissions, events, queries and support.
        </p>

      </div>

      <div className="contact-container">

        {/* LEFT INFO */}
        <div className="contact-info">

          <div className="info-box">
            <h2>Address</h2>

            <p>
              MSITM Degree College,
              Gonda, Uttar Pradesh, India
            </p>
          </div>

          <div className="info-box">
            <h2>Phone</h2>

            <p>+91 9876543210</p>
          </div>

          <div className="info-box">
            <h2>Email</h2>

            <p>msitmcollege@gmail.com</p>
          </div>

          <div className="info-box">
            <h2>Working Hours</h2>

            <p>
              Monday - Saturday <br />
              9:00 AM - 5:00 PM
            </p>
          </div>

        </div>

        {/* RIGHT FORM */}

        <div className="contact-form">

          <form onSubmit={handleSubmit}>

            <div className="inputbox">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <label>Full Name</label>
            </div>

            <div className="inputbox">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <label>Email Address</label>
            </div>

            <div className="inputbox">
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
              <label>Subject</label>
            </div>

            <div className="textarea-box">
              <textarea
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <label>Your Message</label>
            </div>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Contactus;