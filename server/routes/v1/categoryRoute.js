import express from 'express';
import { postCategory, updateCategory, getAllCategory } from "../../controller/category.js";
import { isAllowPerson, isAuthenticated } from '../../middlewear/checkAuth.js';
import { checkPermission } from '../../middlewear/checkPermission.js';
import { PERMISSIONS } from '../../dbConfig/permissions.js';


const router = express.Router();

router.post('/create/category',isAuthenticated,isAllowPerson,checkPermission(PERMISSIONS.CREATE_CATEGORY),postCategory)
router.put('/update/category/:id',isAuthenticated,isAllowPerson,checkPermission(PERMISSIONS.EDIT_CATEGORY),updateCategory)
router.get('/all',getAllCategory)

export default router;
