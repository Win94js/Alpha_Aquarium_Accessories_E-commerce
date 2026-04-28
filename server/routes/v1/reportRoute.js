import express from "express";
import { getAdminReports } from "../../controller/report.js";
import { isAuthenticated } from "../../middlewear/checkAuth.js";
import { checkPermission } from "../../middlewear/checkPermission.js";
import { PERMISSIONS } from "../../dbConfig/permissions.js";

const router = express.Router();

router.get(
  "/summary",
  isAuthenticated,
  checkPermission(PERMISSIONS.VIEW_REPORTS),
  getAdminReports
);

export default router;
