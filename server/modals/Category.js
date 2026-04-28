import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    cName : {
        type : String,
        required: true,        
    },
    cImage: {
        type: String,
        default: "",
    },
    cIcon: {
        type: String,
        default: "",
    },
    cStatus : {
        type : String,
       enum : ["active","inactive","archive"],
       default: "active",
    },
    createdBy: {
        type:mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    updatedBy: [
        {
        user:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "User"
    },updatedAt:{
        type:Date,
        default:Date.now,
    }}]
    

},{timestamps:true})

export const categoryModel = mongoose.model("Category",categorySchema);
