const express = require("express");

const router = express.Router();

const {
  sendContactMessage,
  getAllContactMessages,
} = require("../controllers/contactController");


// ==============================
// User sends contact message
// POST /api/contact
// ==============================

router.post("/", sendContactMessage);


// ==============================
// Admin gets all contact messages
// GET /api/contact
// ==============================

router.get("/", getAllContactMessages);


module.exports = router;