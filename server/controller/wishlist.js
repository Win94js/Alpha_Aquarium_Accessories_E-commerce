import { wishlistProductModel } from "../modals/WishlistProduct.js";
import { productModel } from "../modals/Product.js";

export const getWishlist = async (req, res, next) => {
  try {
    const items = await wishlistProductModel
      .find({ userId: req.user.id })
      .populate("productId", "pName pSalePrice pDisPrice pImg pCategory");

    return res.status(200).json({ message: "Wishlist retrieved", items });
  } catch (err) {
    next(err);
  }
};

export const addWishlistItem = async (req, res, next) => {
  try {
    const { productId } = req.body;
    if (!productId) {
      return res.status(400).json({ message: "Product id required" });
    }

    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const item = await wishlistProductModel.create({
      userId: req.user.id,
      productId,
    });

    return res.status(201).json({ message: "Added to wishlist", item });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(200).json({ message: "Already in wishlist" });
    }
    next(err);
  }
};

export const removeWishlistItem = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const result = await wishlistProductModel.findOneAndDelete({
      userId: req.user.id,
      productId,
    });

    if (!result) {
      return res.status(404).json({ message: "Wishlist item not found" });
    }

    return res.status(200).json({ message: "Removed from wishlist" });
  } catch (err) {
    next(err);
  }
};
