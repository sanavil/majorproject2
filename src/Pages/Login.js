import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

  const navigate = useNavigate();

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const loginData = {
        email: e.target.email.value,
        password: e.target.password.value
      };

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        loginData
      );

      // token save
      localStorage.setItem("token", res.data.token);

      // role save
      localStorage.setItem("role", res.data.role);

      alert(res.data.message);

      console.log(res.data);
     
      // Redirect according to role
      if (res.data.role === "admin") {

        navigate("/admin");

      } else {

        navigate("/dashboard");
      }

    } catch (error) {

      console.log(error);

    alert(error.response?.data?.message || "Login Failed");

console.log(error.response?.data);

console.log(error);
    }
  };

  return (
    <section>
      <div className="loginbox">

        <form onSubmit={handleSubmit}>

          <h2><u>Login</u></h2>

          <div className="inputbox">
            <span className="icon">📧</span>
            <input type="email" required name="email" id="email" />
            <label>Email</label>
          </div>

          <div className="inputbox">
            <span className="icon">🔒</span>
            <input type="password" required name="password" />
            <label>Password</label>
          </div>

          <div className="rememberforgot">
            <label className="remember-label">
              <input type="checkbox" id="rememberMe" />
              <span> Remember me</span>
            </label>

            <Link to="/forgot">Forgot Password?</Link>
          </div>

          <button type="submit">Login</button>

          <div className="registerlink">
            <p>
              Don't have an account?{" "}
              <Link to="/Register">Register</Link>
            </p>
          </div>

        </form>

      </div>
    </section>
  );
}

export default Login;