import footModel from "../models/footmodel.js";
import fs from 'fs'

//add food item

const addFood= async(req,res)=>{

let image_filename = `${req.file.filename}`

const food= new footModel({
    name:req.body.name,
    description:req.body.description,
    price:req.body.price,
    category:req.body.category,
    image:image_filename
})
    try {
        await food.save();
        res.json({success:true,message:"Food added"})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }
}


//add food list
const listFood=async(req,res)=>{
   try {
    const food =await footModel.find({});
    res.json({success:true,data:food})
   } catch (error) {
    console.log(error);
     res.json({success:false,message:"error"})
   }

}
//remove food item

const removeFood=async (req,res)=>{
    try {
        const food=await footModel.findById(req.body.id);
        fs.unlink(`uploads/${food.image}`,()=>{})

        await footModel.findByIdAndDelete(req.body.id);
        res.json({success:true,message:"food removed"})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"error"})
    }
}

export {addFood,listFood,removeFood}
