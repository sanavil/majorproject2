import img from "../Assets/college.jpg";

function Hero() {
  return (
    <div
      style={{
        height: "90vh",
        backgroundImage: `url(${img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.5)",
          top: 0,
          left: 0,
        }}
      ></div>

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          color: "white",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "40px" }}>
          Welcome to MSITM College
        </h1>

        <p>Where Knowledge Meets Innovation</p>

        <button
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            border: "none",
            borderRadius: "20px",
            background: "cyan",
            cursor: "pointer",
          }}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Hero;