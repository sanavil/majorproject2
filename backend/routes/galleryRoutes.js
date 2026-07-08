const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {

    addImage,

    getImages,

    deleteImage

} = require("../controllers/galleryController");


// Upload Image
router.post(

    "/add",

    upload.single("image"),

    addImage

);


// Get All Images
router.get(

    "/",

    getImages

);


// Delete Image
router.delete(

    "/:id",

    deleteImage

);

module.exports = router;