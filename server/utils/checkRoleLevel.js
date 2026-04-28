import userModel from "../modals/User.js";

export const checkRoleLevel = async (req,res,next)=>{
    try{
        const reqUserId = req.user.id;
        const updateUserId = req.params.id;

        const reqUserRole = req.user.userRole;
        const targetUser = await userModel.findById(updateUserId);
        if(!targetUser){
            return res.status(400).json({message:"Update User Not Found!"})
        }
        if( reqUserId == updateUserId) return res.status(400).json({message:"Cann't action by self "})
        if( reqUserRole >=  targetUser.userRole ) return res.status(400).json({message:"Cann't action above level user role"})
        next();
}catch(error){
    return res.status(500).json({message:"error occur in check role level",error})
}
} 
