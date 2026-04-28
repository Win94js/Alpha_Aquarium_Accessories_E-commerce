import jwt, { decode } from 'jsonwebtoken';
import userModel from '../modals/User.js';
import {ROLE_PERMISSIONS} from '../dbConfig/role.js'
import { verifyAccessToken, verifyRefreshToken } from '../services/tokenService.js';
import { isAccessJtiBlacklisted } from '../services/blacklistService.js';
import { AuditLog } from '../modals/AuditLog.js';
import { RefreshToken } from '../modals/RefreshToken.js';

export const isAuthenticated = async (req,res,next) => {

    try{ 
        const token = req.cookies.token;
        // console.log('access token from authetication ',token)
        if(!token){
            return res.status(401).json({message:"Unauthorized"})
        }
        const resfreshToken = req.cookies?.refreshToken;
        // console.log('resfreshToken fron isauth',resfreshToken)
        

         if(!resfreshToken) return res.status(400).json({message:"Refresh token not found"})
        const decodeRefresh = verifyRefreshToken(resfreshToken);
        
        const stored = await RefreshToken.findOne({jti:decodeRefresh.jti, user: decodeRefresh.id});
        if(!stored || stored.revoked){
            return res.status(401).json({message: "No token provide or revoked token."});
        };

        
   
        const decode = verifyAccessToken(token);
        // console.log("decode",decode);

        if(await isAccessJtiBlacklisted(decode.jti)){
            return res.status(401).json({message:"Not reachable, Token revoked!"})
        }
        const user = await userModel.findById(decode.id).select('-password');
        if(!user) return res.status(401).json({message:"Invalid user!"});
        req.user = user;
        next()
    }catch(err){
        res.status(500).json({message:"Authentication failed!",err})
    }
}

export const isAllowPerson = async (req,res,next) =>{
    try{
        
        // Optional: load recent refresh token for this user (example)
        // const recent = await RefreshToken.findOne({ user: user._id, revoked: false }).sort({ createdAt: -1 });
        const user =req.user;
        // console.log('user',user)
        const ip = req.ip|| req.headers["x-forwarded-for"] || req.socket.remoteAddress;
        const ua = req.get("User-Agent") || "";

        const allowRole = Object.keys(ROLE_PERMISSIONS).map(Number);
        // console.log('allowRole',allowRole)
        let reqUserRole = req.user.userRole;
        if(!allowRole.includes(reqUserRole) ){
            return res.status(403).json({message:"No permission for this user."})
        }
        // Example suspicious condition: missing UA or different country/ip pattern (placeholder)
        if(!ua || recentlyDifferentIp(ip)){
            await AuditLog.create({
                actor: user._id,
                target: user._id,
                action: "suspicious_access",
                detail: {ip,ua}
            });
            // optional: revoke all refresh tokens for user (force re-login)
        // await RefreshToken.updateMany({ user: user._id }, { revoked: true });
        }
        next()

        // console.log('reqUser is admin',reqUserRole)
    }catch(err){
        return res.status(500).json({message:err.message})
        // console.log('err admin',err)
    }

    
}

const recentlyDifferentIp =(ip) =>{
    return false;
}