import "./Hero.css";
import img from "../Assets/college.jpg";

function Hero() {
  return (
    <div
      className="hero"
      style={{ backgroundImage: `url(${img})` }}
    >
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1>
          Welcome to Meena Shah Institute Of Technology &
          Management Degree College
        </h1>

        <p>Where Knowledge Meets Innovation</p>

        {/* <button className="hero-btn">
          Get Started
        </button> */}
      </div>
    </div>
  );
}

export default Hero;