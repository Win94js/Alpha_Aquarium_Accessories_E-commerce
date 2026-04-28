import mongoose from "mongoose";

export const buildFilter = (req,res) =>  {
    const match = {};
    match.isDeleted = false
    if(req.query.search){

        const cleanSearch = req.query.search.replace(/['"]+/g, '')
        match.$or=[
            {name: {$regex: cleanSearch, $options:"i"}},

            {email: {$regex: cleanSearch, $options:"i"}},
        ]
        
    }
    if(req.query.category){
        match.category =    new mongoose.Types.ObjectId(req.query.category)
    }
    if(req.query.minPrice || req.query.maxPrice){
        match.price = {}
        if(req.query.minPrice) match.price.$gte = Number(req.query.minPrice)    
        if(req.query.maxPrice) match.price.$lte = Number(req.query.maxPrice)
    } 
return match;
}