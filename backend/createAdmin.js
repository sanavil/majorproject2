require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI);

const createAdmin = async () => {

    try {

        const admin = await User.findOne({

            role: "admin"

        });

        if (admin) {

            console.log("Admin Already Exists");

            process.exit();

        }

        const password = await bcrypt.hash(

            "Admin@123",

            10

        );

        await User.create({

            firstName: "Super",

            lastName: "Admin",

            fatherName: "Admin",

            motherName: "Admin",

            email: "admin@msitm.com",

            phone: "9999999999",

            dob: "2000-01-01",

            gender: "Male",

            course: "Administration",

            semester: "0",

            address: "MSITM",

            city: "Gonda",

            state: "Uttar Pradesh",

            pincode: "271001",

            password,

            role: "admin",

            approvalStatus: "Approved",

            accountStatus: "Active"

        });

        console.log("Admin Created Successfully");

        process.exit();

    }

    catch (error) {

        console.log(error);

        process.exit();

    }

};

createAdmin();