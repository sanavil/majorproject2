const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {
  addEvent,
  getEvents,
  updateEvent,
  deleteEvent
} = require("../controllers/eventController");


// ======================
// ADD EVENT
// ======================
router.post(
  "/add",
  upload.single("image"),
  addEvent
);


// ======================
// GET ALL EVENTS
// ======================
router.get(
  "/",
  getEvents
);


// ======================
// UPDATE EVENT
// ======================
router.put(
  "/:id",
  upload.single("image"),
  updateEvent
);


// ======================
// DELETE EVENT
// ======================
router.delete(
  "/:id",
  deleteEvent
);


module.exports = router;