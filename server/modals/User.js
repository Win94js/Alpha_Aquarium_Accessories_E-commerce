import mongoose, { Mongoose } from "mongoose"

const userSchema = new mongoose.Schema({
    name: {
        type : String,
        required : true,
        maxLength: 32,
    },
    email: { 
        type : String,
        required : true,
        trim: true,
        index: { unique: true },
        match: /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/,
    },
    phoneNumber : {
        type : String,
        required: false,

    },
    address: {
        city: {type : String, trim : true, required : false,},
        township: {type : String, trim : true, required : false,},
        zipCode : {type : String},
        street: {type : String,},
    },
    password: {
        type: String,
        required: true,
        select: false,
    },
    userRole:{
        type : Number,   /* admin for 0 , subadmin for 1 , staff user for 2 ,cashier for 3, normal user for 4 in later may be added new role */
        default: 4,
    },
    permissions:{
        type: [String],
        default: [],
    }
    ,
    userImg : {
        type : [String],
        default : ["user.png"],
    },
    userDevice : {
        type : [String],
        default: [],
    },
    userHistory : {
        type : [String],
        default : [],
    },
    isDeleted:{
        type: Boolean,
        default: false,
        index: true,
    },
    deletedAt:{
        type: Date,
        default: null,
    },
    deletedBy:{
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        default : null,
    },
    restoredAt:{
        type: Date,
        default: null,
    },
    isRestored:{
        type:Boolean,
        default:false,
        index:true
    },
    restoredBy: {
         type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        default : null,

    }
    ,
    createdBy:{
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        default : null,
    }

},{timestamps: true})

// Fast deleted users pagination
userSchema.index({ deletedAt: 1 }, { partialFilterExpression: { isDeleted: true } });

// Default pagination
userSchema.index({ _id: 1 });

userSchema.pre(/^find/,function(){
    if(!this.getOptions().showDeleted){
        this.where({isDeleted: {$ne:true}});
    }

   
})

const userModel = mongoose.model("User",userSchema)
export default userModel;