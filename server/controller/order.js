import { orderModel } from "../modals/Order.js";
import { productOrderModel } from "../modals/ProductOrder.js";
import { cartModel } from "../modals/Cart.js";
import { productCartModel } from "../modals/ProductCart.js";
import { productModel } from "../modals/Product.js";
import { PERMISSIONS } from "../dbConfig/permissions.js";

const canManageOrders = (user) => {
  const roleOk = user?.userRole !== undefined && user.userRole <= 1;
  const permOk = Array.isArray(user?.permissions) && user.permissions.includes(PERMISSIONS.EDIT_ORDER);
  return roleOk || permOk;
};

const recomputeCartTotal = async (cartId) => {
  const items = await productCartModel.find({ cart_id: cartId });
  const total = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );
  await cartModel.findByIdAndUpdate(cartId, { $set: { total_price: total } });
  return { items, total };
};

export const createOrderFromCart = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const cart = await cartModel.findOne({ user_id: userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const { items, total } = await recomputeCartTotal(cart._id);
    if (items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const productIds = items.map((i) => i.product_id);
    const products = await productModel
      .find({ _id: { $in: productIds } })
      .select("pQuantity");
    const productMap = new Map(
      products.map((p) => [p._id.toString(), p])
    );

    for (const item of items) {
      const product = productMap.get(item.product_id.toString());
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      if (product.pQuantity !== undefined && product.pQuantity < item.quantity) {
        return res
          .status(400)
          .json({ message: "Insufficient product quantity" });
      }
    }

    const order = await orderModel.create({
      user_id: userId,
      total,
      status: "pending",
    });

    const orderItems = items.map((item) => ({
      order_id: order._id,
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.price,
    }));

    await productOrderModel.insertMany(orderItems);

    for (const item of items) {
      await productModel.findByIdAndUpdate(item.product_id, {
        $inc: { pQuantity: -item.quantity },
      });
    }

    await productCartModel.deleteMany({ cart_id: cart._id });
    await cartModel.findByIdAndUpdate(cart._id, { $set: { total_price: 0 } });

    return res.status(201).json({
      message: "Order created",
      orderId: order._id,
    });
  } catch (err) {
    next(err);
  }
};

export const getOrders = async (req, res, next) => {
  try {
    const canViewAll = canManageOrders(req.user);
    const match = canViewAll ? {} : { user_id: req.user.id };

    const orders = await orderModel
      .find(match)
      .sort({ createdAt: -1 })
      .populate("user_id", "name email")
      .populate({
        path: "items",
        populate: {
          path: "product_id",
          select: "pName pSalePrice pDisPrice pImg pCategory",
        },
      });

    return res.status(200).json({ message: "Orders retrieved", orders });
  } catch (err) {
    next(err);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const order = await orderModel
      .findById(id)
      .populate("user_id", "name email")
      .populate({
        path: "items",
        populate: {
          path: "product_id",
          select: "pName pSalePrice pDisPrice pImg pCategory",
        },
      });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    const canViewAll = canManageOrders(req.user);
    if (!canViewAll && order.user_id.toString() !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    return res.status(200).json({ message: "Order retrieved", order });
  } catch (err) {
    next(err);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const canUpdate = canManageOrders(req.user);
    if (!canUpdate) {
      return res.status(403).json({ message: "Permission denied" });
    }

    const { id } = req.params;
    const { status } = req.body;
    const allowed = ["pending", "paid", "shipped", "completed", "cancelled"];

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const order = await orderModel.findByIdAndUpdate(
      id,
      { $set: { status } },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    return res.status(200).json({ message: "Order status updated", order });
  } catch (err) {
    next(err);
  }
};
