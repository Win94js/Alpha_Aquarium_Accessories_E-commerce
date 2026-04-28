import { cartModel } from "../modals/Cart.js";
import { productCartModel } from "../modals/ProductCart.js";
import { productModel } from "../modals/Product.js";

const parsePrice = (product) => {
  const raw =
    product?.pDisPrice ??
    product?.pSalePrice ??
    product?.pOrgPrice ??
    0;
  const num = Number(raw);
  return Number.isFinite(num) ? num : 0;
};

const getOrCreateCart = async (userId) => {
  let cart = await cartModel.findOne({ user_id: userId });
  if (!cart) {
    cart = await cartModel.create({ user_id: userId, total_price: 0 });
  }
  return cart;
};

const recomputeTotal = async (cartId) => {
  const items = await productCartModel.find({ cart_id: cartId });
  const total = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );
  await cartModel.findByIdAndUpdate(cartId, { $set: { total_price: total } });
  return total;
};

export const getCart = async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user.id);
    const items = await productCartModel
      .find({ cart_id: cart._id })
      .populate("product_id", "pName pSalePrice pDisPrice pImg pCategory");

    return res.status(200).json({
      message: "Cart retrieved",
      cart: {
        ...cart.toObject(),
        items,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const addCartItem = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    const qty = Number(quantity ?? 1);

    if (!productId) {
      return res.status(400).json({ message: "Product id required" });
    }
    if (!Number.isFinite(qty) || qty < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const cart = await getOrCreateCart(req.user.id);
    const price = parsePrice(product);

    const existing = await productCartModel.findOne({
      cart_id: cart._id,
      product_id: productId,
    });

    const totalQty = existing ? existing.quantity + qty : qty;
    if (product.pQuantity !== undefined && product.pQuantity < totalQty) {
      return res
        .status(400)
        .json({ message: "Insufficient product quantity" });
    }

    if (existing) {
      existing.quantity = totalQty;
      existing.price = price;
      await existing.save();
    } else {
      await productCartModel.create({
        cart_id: cart._id,
        product_id: productId,
        quantity: qty,
        price,
      });
    }

    const total = await recomputeTotal(cart._id);

    return res.status(201).json({
      message: "Item added to cart",
      total_price: total,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Item already exists in cart" });
    }
    next(err);
  }
};

export const updateCartItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;
    const qty = Number(quantity);

    if (!Number.isFinite(qty)) {
      return res.status(400).json({ message: "Quantity is required" });
    }

    const cart = await getOrCreateCart(req.user.id);
    const item = await productCartModel.findOne({
      _id: itemId,
      cart_id: cart._id,
    });
    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    if (qty < 1) {
      await productCartModel.deleteOne({ _id: itemId });
      const total = await recomputeTotal(cart._id);
      return res.status(200).json({
        message: "Item removed from cart",
        total_price: total,
      });
    }

    const product = await productModel.findById(item.product_id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    if (product.pQuantity !== undefined && product.pQuantity < qty) {
      return res
        .status(400)
        .json({ message: "product quantity low" });
    }

    item.quantity = qty;
    item.price = parsePrice(product);
    await item.save();

    const total = await recomputeTotal(cart._id);
    return res.status(200).json({
      message: "Cart item updated",
      total_price: total,
    });
  } catch (err) {
    next(err);
  }
};

export const removeCartItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const cart = await getOrCreateCart(req.user.id);
    const item = await productCartModel.findOneAndDelete({
      _id: itemId,
      cart_id: cart._id,
    });
    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    const total = await recomputeTotal(cart._id);
    return res.status(200).json({
      message: "Cart item removed",
      total_price: total,
    });
  } catch (err) {
    next(err);
  }
};

export const clearCart = async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user.id);
    await productCartModel.deleteMany({ cart_id: cart._id });
    await cartModel.findByIdAndUpdate(cart._id, { $set: { total_price: 0 } });

    return res.status(200).json({ message: "Cart cleared" });
  } catch (err) {
    next(err);
  }
};
