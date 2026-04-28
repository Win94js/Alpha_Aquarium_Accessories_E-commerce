import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    pName : {
        type: String,
        required : true,

    },
     pQuantity:{
        type: Number,
        default: 1,
    },
    pSalePrice : {
        type : String,
        requierd: true,
        default : 0,

    },
    pCategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required : true,
    },
    pDescription: {
        type: String,
    },
    pBrand: {
        type: String,
        default: "",
    },
    pSpecs: {
        type: Object,
        default: {},
    },
    pOrgPrice : {
        type : String,
        default : 0,

    },
    pDisPrice : {
        type : String,        
        default : 0,
    },
    pImg : {
        type : [String],
        default : "product.png"
    },
    pReviewRating: [{
        review : {type : String},
        user: {
            type:mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
        rating: {type: Number, default : 0},
        createdAt : { type: Date, default: Date.now()
        },
    }],
    pStatus:{
        type: Boolean,
        default: true
    },
   
    
},{timestamps:true})

export const productModel = mongoose.model('Product',productSchema);
