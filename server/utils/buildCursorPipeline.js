import mongoose from "mongoose";

export const buildCursorPipeline = ({
    baseMatch ={},
    limit =5,
    cursor,
    sortedField="_id",
    populate= null,
    project = null
    
}) => {
    const match = {...baseMatch};
    if(cursor){
        match[sortedField] = sortedField === "_id"? {$gt: new mongoose.Types.ObjectId(cursor)} : {$gt:cursor};
    }
    const pipeline = [
        {$match: match},
        {$sort:{[sortedField]:1}},
        {$limit: limit+1}
    ];
    if(populate){
        pipeline.push(
            {
                $lookup:{
                    from: populate.from,
                    localField: populate.localField,
                    foreignField: "_id",
                    as: populate.as
                    
                }
            },
            {
                $unwind:{
                    path:`$${populate.as}`,
                    preserveNullAndEmptyArrays:true
                }
            }
        )
    };
    if(project){
        pipeline.push({$project: project})
    }
    return pipeline;
}