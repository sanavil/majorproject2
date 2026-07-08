const User = require("../models/User");


// =======================================
// GET PENDING STUDENTS
// =======================================

const getPendingStudents = async (req, res) => {

    try {

        const students = await User.find({

            role: "student",
            approvalStatus: "Pending"

        }).select("-password");

        return res.status(200).json(students);

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: "Server Error"
        });

    }

};


// =======================================
// APPROVE STUDENT
// =======================================

const approveStudent = async (req, res) => {

    try {

        const student = await User.findById(req.params.id);

        if (!student) {

            return res.status(404).json({
                message: "Student Not Found"
            });

        }

        student.approvalStatus = "Approved";

        await student.save();

        return res.status(200).json({

            success: true,
            message: "Student Approved Successfully"

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: "Server Error"
        });

    }

};


// =======================================
// REJECT STUDENT
// =======================================

const rejectStudent = async (req, res) => {

    try {

        const student = await User.findById(req.params.id);

        if (!student) {

            return res.status(404).json({
                message: "Student Not Found"
            });

        }

        student.approvalStatus = "Rejected";

        await student.save();

        return res.status(200).json({

            success: true,
            message: "Student Rejected Successfully"

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: "Server Error"
        });

    }

};

// =======================================
// GET APPROVED STUDENTS
// =======================================

const getApprovedStudents = async (req, res) => {

    try {

        const students = await User.find({

            role: "student",

            approvalStatus: "Approved"

        }).select("-password");

        return res.status(200).json(students);

    }

    catch (error) {

        console.log(error);

        return res.status(500).json({

            message: "Server Error"

        });

    }

};
// =======================================
// GET ALL STUDENTS
// =======================================

const getAllStudents = async (req, res) => {

    try {

        const students = await User.find({

            role: "student"

        }).select("-password");

        return res.status(200).json(students);

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: "Server Error"
        });

    }

};


module.exports = {

    getPendingStudents,

    approveStudent,

    rejectStudent,

    getAllStudents,

    getApprovedStudents

};