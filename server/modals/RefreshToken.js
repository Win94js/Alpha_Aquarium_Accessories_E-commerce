import mongoose from "mongoose";

const refreshTokenSchema = new mongoose.Schema({
    jti: {type:String, required: true, unique : true},
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    revoked: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
    expiresAt: { type: Date, required: true },
    ip: {type:String},
    userAgent: {type:String}
})

export const RefreshToken =  mongoose.model("RefreshToken", refreshTokenSchema);