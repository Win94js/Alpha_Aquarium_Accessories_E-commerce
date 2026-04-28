import express from "express";
import {
  addWishlistItem,
  getWishlist,
  removeWishlistItem,
} from "../../controller/wishlist.js";

const router = express.Router();

router.get("/", getWishlist);
router.post("/", addWishlistItem);
router.delete("/:productId", removeWishlistItem);

export default router;
