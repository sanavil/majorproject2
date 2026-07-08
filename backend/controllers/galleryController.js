const Gallery=require("../models/Gallery");

// Add Image
const addImage=async(req,res)=>{

try{

const gallery=await Gallery.create({

title:req.body.title,

image:req.file?req.file.filename:""

});

res.status(201).json({

success:true,

message:"Image Uploaded Successfully",

gallery

});

}

catch(error){

console.log(error);

res.status(500).json({

success:false,

message:"Server Error"

});

}

};

// Get Images

const getImages=async(req,res)=>{

try{

const images=await Gallery.find().sort({

createdAt:-1

});

res.json(images);

}

catch(error){

console.log(error);

res.status(500).json({

success:false,

message:"Server Error"

});

}

};

// Delete Image

const deleteImage=async(req,res)=>{

try{

await Gallery.findByIdAndDelete(req.params.id);

res.json({

success:true,

message:"Image Deleted Successfully"

});

}

catch(error){

console.log(error);

res.status(500).json({

success:false,

message:"Server Error"

});

}

};

module.exports={

addImage,

getImages,

deleteImage

};