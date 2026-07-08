const Notice = require("../models/Notice");

// Add Notice
const addNotice = async (req, res) => {

    try {

        const notice = await Notice.create(req.body);

        res.status(201).json({

            success: true,

            message: "Notice Added Successfully",

            notice

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// Get Notices
const getNotices = async (req, res) => {

    try {

        const notices = await Notice.find().sort({

            createdAt: -1

        });

        res.json(notices);

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// Delete Notice
const deleteNotice = async (req, res) => {

    try {

        await Notice.findByIdAndDelete(req.params.id);

        res.json({

            success: true,

            message: "Notice Deleted Successfully"

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

module.exports = {

    addNotice,

    getNotices,

    deleteNotice

};