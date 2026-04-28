
import bcrypt from 'bcryptjs';
import userModel from '../modals/User.js';
import { validateEmail } from '../utils/checkValidate.js';

import jwt from 'jsonwebtoken';
import { ROLE_PERMISSIONS } from '../dbConfig/role.js';
import { createAccessToken, createRefreshToken, verifyRefreshToken } from '../services/tokenService.js';
import { RefreshToken } from '../modals/RefreshToken.js';
import { blacklistAccessjti } from '../services/blacklistService.js';
import { AuditLog } from '../modals/AuditLog.js';
import { checkAuthLogger } from '../logger.js';
import { getDeleteDocs } from '../services/getDeleteDocs.js';
import { getDocs } from '../services/getDocs.js';
import { buildFilter } from '../utils/buildFilter.js';
import { removeUserSecretData } from '../utils/removeDataView/userDataView.js';




export const postAdmin = async (req, res) => {
    try {
    const { name, email, password, cPassword, userRole } = req.body;
    let error = {};

    // Required fields
    if (!name) error.name = "User name must be filled!";
    if (!email) error.email = "Email must be filled!";
    if (!password) error.password = "Password must be filled!";

    // Early return if missing fields
    if (Object.keys(error).length > 0) {
        return res.status(400).json({ errors: error });
    }

    // Name length
    if (name.length < 3 || name.length > 25) {
        error.name = "Name length must be between 3 - 25";
    }

    // Validate email
    if (!validateEmail(email)) {
        error.email = "Invalid email format!";
    }

    // Check if email exists
    const existEmail = await userModel.findOne({ email });
    if (existEmail) {
        error.email = "Email already exists, try another";
    }

    // Password checks
    if (password !== cPassword) {
        error.password = "Confirm password must match password";
    } else if (password.length < 8 || password.length > 255) {
        error.password = "Password length must be at least 8 characters";
    }

    // Return all collected errors
    if (Object.keys(error).length > 0) {
        return res.status(400).json({ errors: error });
    }
        // for create other account
        const createdBy = req.user ? req.user._id : null;
    // Create admin
   

        const salt = await bcrypt.genSalt(10);
        const hashedPass = await bcrypt.hash(password, salt);
        let role = userRole !== undefined ? userRole : 4;
        if (!req.user) {
            // create normal users acc
            role = 4;
        } else if (role < req.user.userRole) {
            return res.status(403).json({ message: "Cannot create higher-level account" });
        }
        const permission = ROLE_PERMISSIONS[role] || [];
        const newAdminUser = await userModel.create({
            name,
            email,
            password: hashedPass,
            userRole: role ,
            permissions:permission,
            createdBy,
        });
        // if(createdBy !== null){
        //     const token = jwt.sign(
        //     { id: newAdminUser._id,userRole:newAdminUser.userRole, },
        //     process.env.JWT_SECRET,
        //     { expiresIn: process.env.JWT_EXPIRES_IN || '3d' }
        // );
        // res.cookie("token", token, {
        //     httpOnly: true,
        //     secure: false,
        //     sameSite: "lax",
        //     maxAge: 7 * 24 * 60 * 60 * 1000,
        //     })
        // }
        // ;

        res.status(201).json({
            message: "Account created successfully",
            _id: newAdminUser._id,
            name: newAdminUser.name,
            email: newAdminUser.email,
            userRole: newAdminUser.userRole,
            phoneNumber: newAdminUser.phoneNumber || "",
            address: newAdminUser.address || {},
            createdAt: newAdminUser.createdAt
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const singInAdmin = async (req,res,next) => {
    try{
    const {email,password} = req.body;
    const ip = req.ip;
    const ua = req.get("User-Agent")
    let error = {}
//    console.log("email",email,"password",password)
    if(!email) error.email = "Please fill email."
    if(!password) error.password = "Please fill password."

    if (Object.keys(error).length > 0) {
        let err =  new Error("Validation errors");
        err.errors = error
        err.statusCode = 400;

        throw err;
        
    }
    
        const findEmail = await userModel.findOne({email}).select("+password")
        if(!findEmail){
            error.email = "Email Not Found!"
            return res.status(400).json({message:"Email Not Found!"})
        }
        // console.log('findemail',findEmail)
        const matchAccount = await bcrypt.compare(password,findEmail.password)
        if(!matchAccount){
        
            
        // return res.status(400).json({message:"checkAuthLogger"});
        let err = new Error("Invalid Password")
        err.statusCode = 400;
        throw err;

    }
        
        // console.log("match account",matchAccount)

        const {token:accessToken, jti:accessJti} = await createAccessToken(findEmail);
        const {token:refreshToken, jti:refreshJti} = await createRefreshToken(findEmail);
        // console.log("refresh jti",accessToken,refreshJti, 'access jti',accessJti);
        if (!refreshJti) {
            console.error("ERROR: refreshJti is undefined! Cannot create RefreshToken record.");
            return res.status(500).json({ message: "Internal server error: Missing token ID." });
        }
        // persis refresh token record
        const expiresAt = new Date(Date.now() + msToMillis(process.env.JWT_REFRESH_EXPIRES || "7d"));
        await RefreshToken.create({
            jti:refreshJti,
            user: findEmail._id,
            expiresAt,
            ip,
            userAgent: ua

        })
       
        // access token cookie
        res.cookie("token", accessToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: msToMillis(process.env.JWT_ACCESS_EXPIRES || "15m"),
            });
        // refresh token cookie
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: msToMillis(process.env.JWT_REFRESH_EXPIRES || "7d"),
            });
        // res.header("Authorization", "Bearer " + token);
        checkAuthLogger.info("Login user", {
                    action: `Login ${findEmail.userRole}`,
                    userId: findEmail.id,
                    userAgent: req.headers['user-agent'],
                    ip: req.ip,
                    
                });
        res.status(200).json({
            message:"Login Successful",
            _id: findEmail._id,
            name: findEmail.name,
            email: findEmail.email,
            userRole: findEmail.userRole,
            createdBy: findEmail.createdBy,
            phoneNumber: findEmail.phoneNumber || "",
            address: findEmail.address || {},
            createdAt: findEmail.createdAt
            })


    }catch(err){
        // checkAuthLogger.warn("Login user error", {
                    
                    
        //             message: err.message
                    
        //         });

        //  res.status(500).json({message:"Login Fialed!",error: err.message});
//        console.log('error',err)
         next(err)

    }

};

export const logoutAdmin = async (req,res) => {
    try{
        const refreshToken = req.cookies?.refreshToken;
        const accessToken = req.cookies?.token;

        if(accessToken){
            try{
            const decode = JSON.parse(Buffer.from(accessToken.split(".")[1],"base64").toString());
            const now = Math.floor(Date.now() / 1000);
            const exp = decode.exp ? (decode.exp - now) : 0;
            if(decode.jti && exp > 0){
                await blacklistAccessjti(decode.jti,exp)
            }
            }catch(err){
        return res.status(400).json({message:"Error occur in logout accestoken record",error :err.message})
    }
            

        }
        if(refreshToken){
            try{
            const decode =  verifyRefreshToken(refreshToken);
            
            const revoke = {revoked:decode.revoked};
   
            const findToken = await RefreshToken.findOne({jti:decode.jti});

            if(findToken){
            const updateRevoke = await RefreshToken.findOneAndUpdate({jti:decode.jti},{revoked:true});
        }

        }catch(err){
        return res.status(400).json({message:"Error occur in logout refresh record",error :err.message})
    }}
    
    res.clearCookie("token");
    res.clearCookie("refreshToken");

    
    res.status(200).json({message: "Logout successfully"})
    }catch(err){
        res.status(500).json({message:"Logout Failed",error: err.message})
    }
};

export const allUser = async (req,res) => {
    // const userId = req.user.id;
    // const users = await userModel.find().select('-password').populate('createdBy',"name email userRole").select('-password')
    // res.status(200).json({message:"Get all users", users: users})
    // console.log('users',users.length)
    try{
        const filter = buildFilter(req)
        const result = await getDocs({
             Model: userModel,
        req,
        baseMatch : filter,
        populate:{
            from:"users",
            localField: "createdBy",
            as: "createdBy"
        },
         project: removeUserSecretData,
      
       })
    if(!result) return res.status(400).json({message: "Error cann't retrieve all user data"})
    return res.status(200).json({
        success:true,
        message:"Retrieve all users",
        ...result
    
    })
    
    }catch(err){
        return res.status(500).json({message: "Error occur in retrieve all userData",error: err.message})
    }
      

   
};

export const deleteUser = async(req,res) => {
    try{
        const deleteUserId = req.params.id;
        const {deleteUserIds} = req.body;
        const requestorId = req.user;
        
        const targets = deleteUserId ? [deleteUserId]: deleteUserIds;
        if(!targets || targets.length === 0 || !Array.isArray(targets)) return res.status(400).json({message: "Delete user not found!"})
    
        const protectedUser = await userModel.find(
            {
                _id:{$in:targets},
                $or:[
                    {_id: requestorId.id},
                    {userRole:{$lte: requestorId.userRole}}
                ]
            
            }
        ).select("name userRole");

        const protectedIds = protectedUser.map(u => u._id.toString());
        const validDeleteIds = targets.filter( targetId => !protectedIds.includes(targetId));

        let deletedCount = 0;
        let deletedDocs = []
        if(validDeleteIds.length > 0){
            deletedDocs = await userModel.find({_id: {$in: validDeleteIds },isDeleted:false}).select("name userRole")
            const result = await userModel.updateMany(
                {_id:{$in:validDeleteIds},isDeleted: false},
                {
                    $set:{
                        isRestored: false,
                        isDeleted: true,
                        deletedAt: new Date(),
                        deletedBy: requestorId.id,
                    }
                }
            );
            if(!result) return res.status(400).json({message:"Cann't delete users"})
            deletedCount = result.modifiedCount;
        }
        const deletedUserInfo = deletedDocs.map(du => ({
            id: du._id,
            name : du.name,
            userRole: du.userRole,
            deletedBy: requestorId.id
        }))
        if(protectedUser.length> 0){
            return res.status(207).json({
                success: deletedCount> 0,
                message: "Partial success. Some users could not be deleted due to rank hierarchy.",
                totalDeleteUser : deletedCount,
                deletedUsers: deletedUserInfo,
                
                error:{
                    description: "You cannot delete yourself or users with a rank equal to or higher than yours.",
                    protectedUser: protectedUser.map(u => ({
                        id: u._id,
                        name : u.name,
                        userRole : u.userRole
                    })
                )
                    
                }
            })
        }
        return res.status(200).json({
            success : true,
            message : `Successfully deleted ${deletedCount} user(s).`,
            totalDeleted : deletedCount,
            deletedUsers: deletedUserInfo
            
        })
    }catch(err){
        return res.status(500).json({message:"Error occur in delete user",error:err.message})
    }

}
export const getDeleteUsers = async(req,res) =>{
    try{
       const result = await getDeleteDocs({
        Model: userModel,
        req,
        populate:{
            from:"users",
            localField: "deletedBy",
            as: "deletedBy"
        },
        //  project: {
        // _id: 1,
        // name: 1,
        // email:1,
        // userRole: 1,
        // deletedAt: 1,
        // password: 0,
        // __v: 0,
    //    "deletedBy._id": 1,
        // "deletedBy.name": 1,
        // "deletedBy.userRole": 1,
    //     "deletedBy.password": 0

    //   }
        project:removeUserSecretData
      
       })
       
    if(!result) return res.status(400).json({message: "Error cann't retrieve deleted user data"})
    return res.status(200).json({
        success:true,
        message:"Retrieve deleted users",
        ...result
    
    })
}catch(err){
    return res.status(500).json({message:"Error occur in retrieve deleted users:",error:err.message})
}
}

export const restoreUsers = async (req,res) => {
    try{
    const {id} = req.params;
    const {targetUserIds} = req.body;
    
    const target = id?[id] : targetUserIds;
    if(!Array.isArray(target) || target.length ===0) return res.status(400).json({message: "No support deleted user id"})
    const trashUsers = await userModel.updateMany(
        {_id:{$in:target},isDeleted:true},
        {
            $set:{isDeleted: false ,restoredAt:new Date(),restoredBy: req.user.id, isRestored: true},
            $unset:{deletedAt:""}
        },
        {setOptions:{showDeleted:true}}
    )
   if(trashUsers.matchedCount ==0) 
    {
        return res.status(404).json({
            success: false,
            message:"No deleted user found!"
        })
    }
      return res.status(200).json({
            success: true,
            message: `Successfully restored ${trashUsers.modifiedCount} user(s).`,
            details: {
                requested: target.length,
                restored: trashUsers.modifiedCount
            }
        });

    }catch(err) {
        return res.status(500).json({message:"Error occur in restore deleted user",error:err.message})
    }
        

}

export const updateUserPermission = async (req,res) =>{
    const updateUserId = req.params.id;
    const {addPermissions=[],removePermissions=[]} = req.body;
    const updatedBy = req.user.id;
    // console.log("updatedUserId",updateUserId,'updatedBy',updatedBy)
    const updateUser = await userModel.findById(updateUserId);

    if(!updateUser) return res.status(404).json({message:"Update user not found!"});

    if(removePermissions.length>0){
        await userModel.findByIdAndUpdate(updateUserId,{$pull:{permissions:{$in:removePermissions}}})
    }
    const updateUserData = await userModel.findByIdAndUpdate(
        updateUserId,
        {
            ...(addPermissions.length>0 && {$addToSet:{permissions:{$each:addPermissions}}})
        
    },{ new: true, runValidators: true }    
    ).select("-password");
    if(!updateUserData){
        return res.status(400).json({message:"Update user model not success!"})
    }
    return res.status(200).json({message:"User permissions update success",data:updateUserData})

}

export const updateUserProfile = async (req, res,next) => {
    try {
        const userId = req.user.id;
        const { name, email, password, phoneNumber, address } = req.body;

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const errors = {};

        // Name validation
        if (name !== undefined && name.trim() === "") {
            errors.name = "Name is required";
        }

        // Email validation
        if (email !== undefined) {
            if (!email.trim()) {
                errors.email = "Email is required";
            } else if (!validateEmail(email)) {
                errors.email = "Invalid email format";
            } else {
                const emailExists = await userModel.findOne({
                    email,
                    _id: { $ne: userId },
                });
                if (emailExists) {
                    errors.email = "Email already in use";
                }
            }
        }

        // Password validation (OPTIONAL)
        // let hashedPassword;
        // if (password !== undefined) {
        //     if (!password.trim() || password.length < 8) {
        //         errors.password = "Password must be at least 8 characters";
        //     } else {
        //         hashedPassword = await bcrypt.hash(password, 12);
        //     }
        // }

        if (Object.keys(errors).length > 0) {
            return res.status(400).json({
                message: "Validation failed",
                errors,
            });
        }

        // Build update object safely
        const updateData = {
            ...(name && { name }),
            ...(email && { email }),
            ...(phoneNumber && { phoneNumber }),
            ...(address && { address }),
            // ...(hashedPassword && { password: hashedPassword }),
        };

        const updatedUser = await userModel.findByIdAndUpdate(
            userId,
            { $set: updateData },
            { new: true, runValidators: true }
        ).select("-password");
        await updatedUser.save()
        return res.status(200).json({
            message: "Profile updated successfully",
            user: updatedUser,
        });

    } catch (err) {
        // console.error(err);
        if(err.code == 11000){
            return res.status(500).json({
            message: `Email already exist with this email '${err.keyValue.email}'`,
            error: err.codeName
        });
        }
        next(err)
        
    }
};
// refresh token
export const refresh = async (req,res) => {
    try{
        const oldToken = req.cookies?.refreshToken;
        const ip = req.ip;
        const ua = req.get("User-Agent");

        if(!oldToken) return res.status(400).json({message:"Refresh token not found"})
        const decode = verifyRefreshToken(oldToken);
        
        const stored = await RefreshToken.findOne({jti:decode.jti, user: decode.id});
        if(!stored || stored.revoked){
            return res.status(401).json({message: "No token provide or revoked token."});
        };

        stored.revoked = true;
        await stored.save();

        await AuditLog.create({
            actor: decode.id,
            target: decode.id,
            action: "refresh_roataion",
            detail:{ip,ua}

        })

        const user = await userModel.findById(decode.id);
        const {token:newAccessToken, jti:newAccessJti} = await createAccessToken(user);
        const {token:newRefreshToken, jti: newRefreshJti} = await createRefreshToken(user);

        const expiresAt = new Date(Date.now() + msToMillis(process.env.JWT_REFRESH_EXPIRES || "7d"));
        await RefreshToken.create({jti:newRefreshJti, user: user._id, expiresAt, ip , userAgent: ua});
        res.cookie("token",newAccessToken,{
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: msToMillis(process.env.JWT_ACCESS_EXPIRES || "15m"),
            })
        res.cookie("refreshToken",newRefreshToken,{
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: msToMillis(process.env.JWT_REFRESH_EXPIRES || "7d"),
            })
        return res.json({message: "Token rotated"})

    }catch(err){
        return res.status(500).json({
            message: "Error occur in refresh token",error:err.message
        })
    }
}

// helper: convert "15m" or "7d" to ms
function msToMillis(str) {
  // small parser: supports "15m", "7d", "3600s"
  if (!str) return 0;
  const re = /^(\d+)([smhd])$/;
  const m = String(str).match(re);
  if (!m) {
    // fallback: milliseconds number
    const n = Number(str);
    return isNaN(n) ? 0 : n;
  }
  const val = Number(m[1]);
  const unit = m[2];
  const map = { s: 1000, m: 60 * 1000, h: 60 * 60 * 1000, d: 24 * 60 * 60 * 1000 };
  return val * (map[unit] || 1000);
}

export const updateUserByAdmin = async (req, res, next) => {
    try {
        const targetId = req.params.id;
        const { name, email, phoneNumber, address, userRole } = req.body;

        const targetUser = await userModel.findById(targetId);
        if (!targetUser) {
            return res.status(404).json({ message: "User not found" });
        }

        const errors = {};
        if (name !== undefined && String(name).trim() === "") {
            errors.name = "Name is required";
        }

        if (email !== undefined) {
            if (!email.trim()) {
                errors.email = "Email is required";
            } else if (!validateEmail(email)) {
                errors.email = "Invalid email format";
            } else {
                const emailExists = await userModel.findOne({
                    email,
                    _id: { $ne: targetId },
                });
                if (emailExists) {
                    errors.email = "Email already in use";
                }
            }
        }

        if (Object.keys(errors).length > 0) {
            return res.status(400).json({
                message: "Validation failed",
                errors,
            });
        }

        const updateData = {
            ...(name !== undefined && { name }),
            ...(email !== undefined && { email }),
            ...(phoneNumber !== undefined && { phoneNumber }),
            ...(address !== undefined && { address }),
            ...(userRole !== undefined && { userRole }),
        };

        const updated = await userModel.findByIdAndUpdate(
            targetId,
            { $set: updateData },
            { new: true, runValidators: true }
        ).select("-password");

        return res.status(200).json({
            message: "User updated successfully",
            user: updated,
        });
    } catch (err) {
        next(err);
    }
};
