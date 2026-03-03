import mongoose from "mongoose";

const userScheema =new mongoose.Schema({
    name :{type : String,required:true},
    email: { type: String,required: true,unique :true},
    password:{type : String,required :true},
},{timestemps:true});

export default mongoose.model("user",userScheema);
