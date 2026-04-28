import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";

export const createAccessToken = async (user)=>{
    // console.log('user from access token',user.name)

    let jti = uuidv4();
    const payload = {
        id: String(user._id),
        role: user.userRole,
        permissions: user.permissions || [],
        jti

    };
    // console.log('payload',payload)
    const token = jwt.sign(payload,process.env.JWT_SECRET,{
        expiresIn: process.env.JWT_ACCESS_EXPIRES || '15m',

    });
    return {token,jti,payload}
}
export const createRefreshToken = async (user) => {
    let jti = uuidv4();
    
    const payload = {
        id: String(user._id),
        role: user.userRole || 0,
        jti,
        
    }
    const token = jwt.sign(payload,process.env.JWT_REFRESH_SECRET,{
        expiresIn: process.env.JWT_REFRESH_EXPIRES || '7d'
    });
    return {token,jti,payload}

}

export const verifyAccessToken = (token) => jwt.verify(token,process.env.JWT_SECRET);
export const verifyRefreshToken = (token) => jwt.verify(token,process.env.JWT_REFRESH_SECRET);