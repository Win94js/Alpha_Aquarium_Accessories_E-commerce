import express, { Router } from 'express'
import { allUser, deleteUser, getDeleteUsers, logoutAdmin, postAdmin,refresh,restoreUsers,singInAdmin, updateUserPermission, updateUserProfile, updateUserByAdmin } from "../../controller/auth.js";
import {  isAllowPerson, isAuthenticated } from '../../middlewear/checkAuth.js';
import { checkPermission } from '../../middlewear/checkPermission.js';
import { PERMISSIONS } from '../../dbConfig/permissions.js';
import {  checkAuthLog } from '../../middlewear/logMiddlewear/checkAuthMid.js';
import { checkRoleLevel } from '../../utils/checkRoleLevel.js';


const router = express.Router();
router.post('/signup/admin',postAdmin)
router.post('/signup/user',isAuthenticated,isAllowPerson,checkPermission(PERMISSIONS.CREATE_ACCOUNT),postAdmin)
router.post('/signin',singInAdmin)
router.post('/refresh',refresh)
router.get('/logout',logoutAdmin)
router.get('/users',isAuthenticated,isAllowPerson,checkPermission(PERMISSIONS.VIEW_ALL_USERS),allUser)
router.put('/user/update-profile/',isAuthenticated,updateUserProfile)
router.put('/users/:id',isAuthenticated,isAllowPerson,checkPermission(PERMISSIONS.EDIT_USER),checkRoleLevel,updateUserByAdmin)
router.put('/updatePermission/:id',isAuthenticated,isAllowPerson,checkPermission(PERMISSIONS.UPDATE_PERMISSIONS),checkRoleLevel,updateUserPermission)
router.delete('/delete',isAuthenticated,isAllowPerson,checkPermission(PERMISSIONS.DELETE_ACCOUNT),deleteUser)
router.get('/deleted-user',isAuthenticated,isAllowPerson,checkPermission(PERMISSIONS.VIEW_ALL_USERS),getDeleteUsers)
router.patch('/trash-user',isAuthenticated,isAllowPerson,checkPermission(PERMISSIONS.DELETE_ACCOUNT),restoreUsers)
export default router
