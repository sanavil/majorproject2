const Event = require("../models/Event");

// ======================
// ADD EVENT
// ======================
const addEvent = async (req, res) => {
  try {
    const { title, description, date, location } = req.body;

    const event = await Event.create({
      title,
      description,
      date,
      location,
      image: req.file ? req.file.filename : "",
    });

    res.status(201).json({
      success: true,
      message: "Event Added Successfully",
      event,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ======================
// GET ALL EVENTS
// ======================
const getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({
      createdAt: -1,
    });

    res.status(200).json(events);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ======================
// UPDATE EVENT
// ======================
const updateEvent = async (req, res) => {
  try {

    const { id } = req.params;

    const updatedData = {
      title: req.body.title,
      description: req.body.description,
      date: req.body.date,
      location: req.body.location,
    };

    if (req.file) {
      updatedData.image = req.file.filename;
    }

    const event = await Event.findByIdAndUpdate(
      id,
      updatedData,
      { new: true }
    );

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Event Updated Successfully",
      event,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ======================
// DELETE EVENT
// ======================
const deleteEvent = async (req, res) => {
  try {

    const { id } = req.params;

    const event = await Event.findByIdAndDelete(id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Event Deleted Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  addEvent,
  getEvents,
  updateEvent,
  deleteEvent,
};