const Contact = require("../models/Contact");

/*
====================================
SAVE CONTACT MESSAGE
POST /api/contact
====================================
*/

const sendContactMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const newMessage = new Contact({
      name,
      email,
      subject,
      message,
    });

    await newMessage.save();

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


/*
====================================
GET ALL CONTACT MESSAGES
GET /api/contact
====================================
*/

const getAllContactMessages = async (req, res) => {
  try {

    const messages = await Contact.find().sort({
      createdAt: -1,
    });

    res.status(200).json(messages);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  sendContactMessage,
  getAllContactMessages,
};