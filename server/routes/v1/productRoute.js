import express from "express";
import {
  createProduct,
  updateProduct,
  getProducts,
  getProductById,
  deleteProduct,
} from "../../controller/product.js";
import { checkPermission } from "../../middlewear/checkPermission.js";
import { PERMISSIONS } from "../../dbConfig/permissions.js";
import { isAuthenticated } from "../../middlewear/checkAuth.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProductById);
router.post(
  "/",
  isAuthenticated,
  checkPermission(PERMISSIONS.CREATE_PRODUCT),
  createProduct
);
router.put(
  "/:id",
  isAuthenticated,
  checkPermission(PERMISSIONS.EDIT_PRODUCT),
  updateProduct
);
router.delete(
  "/:id",
  isAuthenticated,
  checkPermission(PERMISSIONS.EDIT_PRODUCT),
  deleteProduct
);

export default router;
