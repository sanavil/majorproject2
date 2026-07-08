const express = require("express");

const router = express.Router();

const {

    addNotice,

    getNotices,

    deleteNotice

} = require("../controllers/noticeController");

// Add Notice
router.post("/add", addNotice);

// Get All Notices
router.get("/", getNotices);

// Delete Notice
router.delete("/:id", deleteNotice);

module.exports = router;