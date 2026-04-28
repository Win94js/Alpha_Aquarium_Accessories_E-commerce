import mongoose from "mongoose";

const wishlistProductSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
  },
  { timestamps: true }
);

wishlistProductSchema.index({ userId: 1, productId: 1 }, { unique: true });

export const wishlistProductModel = mongoose.model(
  "WishlistProduct",
  wishlistProductSchema
);
