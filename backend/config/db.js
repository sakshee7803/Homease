import mongoose from "mongoose"

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://Sakshi:Homease@cluster0.jum4d.mongodb.net/Homease').then(()=>console.log("DB Connected"));
}