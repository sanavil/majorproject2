import "./Aboutus.css";

function Aboutus() {
  return (
    <section className="about-section">

      <div className="about-box">
        <h1>About Our College</h1>

        <p>
          MSITM Degree College is committed to providing quality
          education, modern facilities, and a learning environment
          that inspires students to grow academically and personally.
        </p>
      </div>

      <div className="content-box">

        <h2>Our Vision</h2>
        <p>
          To become a leading educational institution that empowers
          students for a bright future.
        </p>

        <h2>Our Mission</h2>
        <p>
          Provide high-quality education, skill development, and
          career opportunities to all students.
        </p>

        <h2>Why Choose Us?</h2>

        <ul>
          <li>Experienced Faculty</li>
          <li>Modern Infrastructure</li>
          <li>Student-Centric Approach</li>
          <li>100% Placement Assistance</li>
        </ul>

      </div>

    </section>
  );
}

export default Aboutus;