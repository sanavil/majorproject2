const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/*
==========================================
REGISTER STUDENT
==========================================
*/

const registerUser = async (req, res) => {

  try {

    const {
      firstName,
      lastName,
      fatherName,
      motherName,
      email,
      phone,
      dob,
      gender,
      course,
      semester,
      address,
      city,
      state,
      pincode,
      password
    } = req.body;


    // Check Email

    const emailExists = await User.findOne({
      email: email.toLowerCase()
    });

    if (emailExists) {

      return res.status(400).json({
        success: false,
        message: "Email already registered."
      });

    }


    // Check Phone

    const phoneExists = await User.findOne({
      phone
    });

    if (phoneExists) {

      return res.status(400).json({
        success: false,
        message: "Phone number already registered."
      });

    }


    // Hash Password

    const hashedPassword = await bcrypt.hash(password, 10);


    // Create Student

    const student = await User.create({

      firstName,
      lastName,
      fatherName,
      motherName,

      email: email.toLowerCase(),

      phone,

      dob,

      gender,

      course,

      semester,

      address,

      city,

      state,

      pincode,

      password: hashedPassword,

      role: "student",

      approvalStatus: "Pending",

      accountStatus: "Active"

    });


    return res.status(201).json({

      success: true,

      message: "Registration Successful. Please wait for Admin Approval.",

      studentId: student._id

    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({

      success: false,

      message: "Registration Failed."

    });

  }

};


/*
==========================================
LOGIN USER
==========================================
*/

const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({

      email: email.toLowerCase()

    });
        // User not found

    if (!user) {

      return res.status(400).json({

        success: false,

        message: "Invalid Email or Password."

      });

    }


    // Check Password

    const isPasswordCorrect = await bcrypt.compare(

      password,

      user.password

    );

    if (!isPasswordCorrect) {

      return res.status(400).json({

        success: false,

        message: "Invalid Email or Password."

      });

    }


    // Student Approval Check

    if (user.role === "student") {

      if (user.approvalStatus === "Pending") {

        return res.status(403).json({

          success: false,

          message: "Your registration is waiting for Admin approval."

        });

      }


      if (user.approvalStatus === "Rejected") {

        return res.status(403).json({

          success: false,

          message: "Your registration has been rejected. Please contact Admin."

        });

      }


      if (user.accountStatus === "Inactive") {

        return res.status(403).json({

          success: false,

          message: "Your account is inactive. Please contact Admin."

        });

      }

    }


    // Generate Token

    const token = jwt.sign(

      {

        id: user._id,

        role: user.role

      },

      process.env.JWT_SECRET,

      {

        expiresIn: "7d"

      }

    );


    return res.status(200).json({

      success: true,

      message: "Login Successful.",

      token,

      role: user.role,

      user

    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({

      success: false,

      message: "Login Failed."

    });

  }

};


module.exports = {

  registerUser,

  loginUser

};