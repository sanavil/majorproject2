const mongoose = require("mongoose");

/*
==================================================
 MSITM College Event & Notice Management System
 User Schema
==================================================
*/

const userSchema = new mongoose.Schema(
  {

    // ===========================
    // PERSONAL INFORMATION
    // ===========================

    firstName: {
      type: String,
      required: true,
      trim: true
    },

    lastName: {
      type: String,
      required: true,
      trim: true
    },

    fatherName: {
      type: String,
      required: true,
      trim: true
    },

    motherName: {
      type: String,
      required: true,
      trim: true
    },

    gender: {
      type: String,
      required: true
    },

    dob: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    address: {
      type: String,
      required: true,
      trim: true
    },

    city: {
      type: String,
      required: true,
      trim: true
    },

    state: {
      type: String,
      required: true,
      trim: true
    },

    pincode: {
      type: String,
      required: true,
      trim: true
    },



    // ===========================
    // ACADEMIC DETAILS
    // ===========================

    course: {
      type: String,
      required: true
    },

    semester: {
      type: String,
      required: true
    },

    rollNumber: {
      type: String,
      default: ""
    },

    enrollmentNumber: {
      type: String,
      default: ""
    },

    admissionYear: {
      type: Number,
      default: null
    },

    passingYear: {
      type: Number,
      default: null
    },



    // ===========================
    // LOGIN DETAILS
    // ===========================

    password: {
      type: String,
      required: true
    },

    role: {
      type: String,
      enum: ["admin", "student"],
      default: "student"
    },



    // ===========================
    // ACCOUNT STATUS
    // ===========================

    approvalStatus: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending"
    },

    accountStatus: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active"
    },



    // ===========================
    // FUTURE FEATURES
    // ===========================

    profileImage: {
      type: String,
      default: ""
    }

  },

  {
    timestamps: true
  }

);

module.exports = mongoose.model("User", userSchema);