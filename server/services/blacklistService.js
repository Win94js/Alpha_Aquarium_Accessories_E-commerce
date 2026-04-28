import { redisClient } from "./redisClient.js";

const accessKey = (jti) => `bl:access:${jti}`

export const blacklistAccessjti = async(jti,ttlSeconds)=>{
    if(!jti) return
    await redisClient.set(accessKey(jti),"1",{EX:ttlSeconds})
}

export const isAccessJtiBlacklisted = async (jti) => {
    
    console.log("isaccessJtiblacklisted",jti)
    if(!jti) return false;
    console.log('resisClient',await redisClient.get(accessKey(jti)))
    const v = await redisClient.get(accessKey(jti));
    console.log('v',v)
    return Boolean(v);
}