import mongoose from "mongoose";

 export const connectDB=async ()=>{
    await mongoose.connect('mongodb+srv://silversnow887:swami15@cluster0.gywhws1.mongodb.net/food-del').then(()=>console.log("DB CONNECTED"));
}