const express = require("express");

const router = express.Router();

const {

    getPendingStudents,

    approveStudent,

    rejectStudent,

    getAllStudents,

    getApprovedStudents

} = require("../controllers/adminController");

// Pending Students

router.get(

    "/pending",

    getPendingStudents

);


// All Students

router.get(

    "/students",

    getAllStudents

);
// Approved Students

router.get(

    "/approved",

    getApprovedStudents

);


// Approve Student

router.put(

    "/approve/:id",

    approveStudent

);


// Reject Student

router.put(

    "/reject/:id",

    rejectStudent

);


module.exports = router;