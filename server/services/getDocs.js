import mongoose from "mongoose";
import { buildCursorPipeline } from "../utils/buildCursorPipeline.js";

export const getDocs = async({
    Model,
    req,
    baseMatch = {},
    sortedField = "_id",

    populate = null,
    project = null
}) => {
    const cursor = req.query.cursor;
    const limit  = Number(req.query.limit) || 5;
    const match = {...baseMatch}
   
    
    const pipeline = buildCursorPipeline({
  baseMatch: {...match},
        cursor,
        limit,
        sortedField,
        populate,
        project
    })
    const result = await Model.aggregate(pipeline);
    let nextCursor = null;
    if(result.length > limit){
        nextCursor = result[limit-1][sortedField];
        result.pop();
    }
    return {
        count: result.length,
        nextCursor,
        data: result,
    }


}