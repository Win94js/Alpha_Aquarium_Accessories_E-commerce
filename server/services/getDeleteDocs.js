import { buildCursorPipeline } from "../utils/buildCursorPipeline.js";

export const getDeleteDocs = async ({
    Model,
    req,
    baseMatch = { isDeleted : true},
    sortedField = "_id",
    populate = null,
    project = null

}) => {
    const cursor = req.query.cursor;
    const limit = Number(req.query.limit) || 5;
    const pipeline = buildCursorPipeline({
        baseMatch: {...baseMatch},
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