import mongoose from "mongoose";

const cartSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    total_price: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

cartSchema.virtual("items", {
  ref: "ProductCart",
  localField: "_id",
  foreignField: "cart_id",
});

export const cartModel = mongoose.model("Cart", cartSchema);
