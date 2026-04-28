import { checkAuthLogger } from "../../logger.js";

export const checkAuthLog = (action) => {
    return (req,res,next) =>{
        // console.log('chechauthlog',req.user._id)
    checkAuthLogger.info("Login user", {
            userId: req.user?.id,
            userAgent: req.headers['user-agent'],
            ip: req.ip,
            action: action
        });
        next();
    }
}