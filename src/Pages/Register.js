import "./Register.css";
import { Link } from "react-router-dom";
import axios from "axios";

function Register() {
const handleSubmit = async (e) => {

  e.preventDefault();

  const pass = e.target.pass.value;
  const cpass = e.target.cpassword.value;

  if (pass !== cpass) {
    alert("Passwords do not match!");
    return;
  }

  try {

    const userData = {
      firstName: e.target.fname.value,
      lastName: e.target.lname.value,
      fatherName: e.target.father.value,
      motherName: e.target.mother.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      dob: e.target.dob.value,
      gender: e.target.gender.value,
      course: e.target.course.value,
      semester: e.target.semester.value,
      address: e.target.address.value,
      city: e.target.city.value,
      state: e.target.state.value,
      pincode: e.target.pincode.value,
      password: pass
    };

    const res = await axios.post(
      "http://localhost:5000/api/auth/register",
      userData
    );

    alert(res.data.message);

  } catch (error) {

    console.log(error);

    alert("Registration Failed");
  }
};

  return (
    <section>
      <div className="registerbox">

        <form onSubmit={handleSubmit}>

          <h2><u>Register Here</u></h2>

         <div className="form-row">
  <div className="inputbox">
    <input name="fname" required />
    <label>First Name</label>
  </div>

  <div className="inputbox">
    <input name="lname" required />
    <label>Last Name</label>
  </div>
</div>

          {/* Row 2 */}
          <div className="form-row">
            <div className="inputbox">
              <input name="father" required />
              <label>Father's Name</label>
            </div>

            <div className="inputbox">
              <input name="mother" required />
              <label>Mother's Name</label>
            </div>
          </div>

          {/* Row 3 */}
          <div className="form-row">
            <div className="inputbox">
              <input type="email" name="email" required />
              <label>Email</label>
            </div>

            <div className="inputbox">
              <input name="phone" required />
              <label>Phone Number</label>
            </div>
          </div>

          {/* Row 4 */}
          <div className="form-row">
            <div className="inputbox">
              <input type="date" name="dob" required />
              {/* <label>Date of Birth</label> */}
            </div>

            <div className="inputbox">
              <select name="gender" required>
                <option value=""></option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
              <label>Gender</label>
            </div>
          </div>

          {/* Row 5 */}
          <div className="form-row">
            <div className="inputbox">
              <select name="course" required>
                <option value=""></option>
                <option>BCA</option>
                <option>BBA</option>
              </select>
              <label>Course</label>
            </div>

            <div className="inputbox">
              <select name="semester" required>
                <option value=""></option>
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
                <option>6</option>
              </select>
              <label>Semester</label>
            </div>
          </div>

          {/* Row 6 */}
          <div className="form-row">
            <div className="inputbox">
              <input name="address" required />
              <label>Address</label>
            </div>

            <div className="inputbox">
              <input name="city" required />
              <label>City</label>
            </div>
          </div>

          {/* Row 7 */}
          <div className="form-row">
            <div className="inputbox">
              <input name="state" required />
              <label>State</label>
            </div>

            <div className="inputbox">
              <input name="pincode" required />
              <label>Pin Code</label>
            </div>
          </div>

          {/* Password */}
          <div className="form-row">
            <div className="inputbox">
              <input type="password" name="pass" required />
              <label>Password</label>
            </div>

            <div className="inputbox">
              <input type="password" name="cpassword" required />
              <label>Confirm Password</label>
            </div>
          </div>

          <button type="submit">Submit</button>

          <div className="registerlink">
            <p>
              Already have an account? <Link to="/Login">Login</Link>
            </p>
          </div>

        </form>
      </div>
    </section>
  );
}

export default Register;