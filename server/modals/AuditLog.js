import mongoose from "mongoose";

const auditSchema = new mongoose.Schema({
    actor: {
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    },
    target: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    action: {type: String},
    detail: {type: mongoose.Schema.Types.Mixed},

},{timestamps: true});

export const AuditLog = mongoose.model("AuditLog",auditSchema);