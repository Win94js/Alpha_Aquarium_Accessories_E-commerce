export const checkPermission = (permission)=>{
    return (req,res,next)=>{
        const userRole = req.user.userRole;
      
        if(userRole == undefined || userRole == null) return res.status(401).json({message: "Unauthorized,Access Denied"})
        if(userRole == 0 ) return next();
        if(req.user.permissions && req.user.permissions.includes(permission)) return next()
        return res.status(403).json({message:"Permission Denied! This user does not allow this permission."})
    }
   
}

