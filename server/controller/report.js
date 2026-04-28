import { orderModel } from "../modals/Order.js";
import { productOrderModel } from "../modals/ProductOrder.js";
import userModel from "../modals/User.js";

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const buildMonthBuckets = (monthsBack = 6) => {
  const now = new Date();
  const buckets = [];
  for (let i = monthsBack - 1; i >= 0; i -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    buckets.push({
      year: date.getFullYear(),
      month: date.getMonth() + 1,
      label: monthNames[date.getMonth()],
    });
  }
  return buckets;
};

export const getAdminReports = async (req, res, next) => {
  try {
    const activeStatuses = ["paid", "shipped", "completed", "pending"];
    const [totalOrders, totalUsers, totalSalesAgg] = await Promise.all([
      orderModel.countDocuments(),
      userModel.countDocuments({ isDeleted: { $ne: true } }),
      orderModel.aggregate([
        { $match: { status: { $in: activeStatuses } } },
        { $group: { _id: null, total: { $sum: "$total" } } },
      ]),
    ]);

    const totalSales = totalSalesAgg[0]?.total || 0;

    const monthBuckets = buildMonthBuckets(6);
    const startDate = new Date(
      monthBuckets[0].year,
      monthBuckets[0].month - 1,
      1
    );

    const salesByMonth = await orderModel.aggregate([
      { $match: { status: { $in: activeStatuses }, createdAt: { $gte: startDate } } },
      {
        $group: {
          _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } },
          sales: { $sum: "$total" },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]);

    const salesData = monthBuckets.map((bucket) => {
      const found = salesByMonth.find(
        (row) => row._id.year === bucket.year && row._id.month === bucket.month
      );
      return { month: bucket.label, sales: found ? Number(found.sales.toFixed(2)) : 0 };
    });

    const categoryAgg = await productOrderModel.aggregate([
      {
        $lookup: {
          from: "products",
          localField: "product_id",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },
      {
        $lookup: {
          from: "categories",
          localField: "product.pCategory",
          foreignField: "_id",
          as: "category",
        },
      },
      { $unwind: { path: "$category", preserveNullAndEmptyArrays: true } },
      {
        $group: {
          _id: "$category._id",
          name: { $first: { $ifNull: ["$category.cName", "Uncategorized"] } },
          value: { $sum: { $multiply: ["$price", "$quantity"] } },
        },
      },
      { $sort: { value: -1 } },
      { $limit: 6 },
    ]);

    const categoryData = categoryAgg.map((row) => ({
      name: row.name || "Uncategorized",
      value: Number((row.value || 0).toFixed(2)),
    }));

    const recentOrders = await orderModel.aggregate([
      { $sort: { createdAt: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: "users",
          localField: "user_id",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: { path: "$user", preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: "productorders",
          localField: "_id",
          foreignField: "order_id",
          as: "items",
        },
      },
      {
        $addFields: {
          itemsCount: {
            $sum: {
              $map: {
                input: "$items",
                as: "item",
                in: "$$item.quantity",
              },
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          id: { $toString: "$_id" },
          customer: { $ifNull: ["$user.name", "Unknown"] },
          date: "$createdAt",
          status: "$status",
          total: "$total",
          items: { $ifNull: ["$itemsCount", 0] },
        },
      },
    ]);

    return res.status(200).json({
      message: "Reports retrieved",
      summary: {
        totalSales: Number(totalSales.toFixed(2)),
        totalOrders,
        totalUsers,
        revenue: Number(totalSales.toFixed(2)),
      },
      salesData,
      categoryData,
      recentOrders,
    });
  } catch (err) {
    next(err);
  }
};
