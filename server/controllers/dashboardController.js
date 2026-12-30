const Product = require("../models/Product");
const Order = require("../models/Order");

const getDashboardStats = async (req, res) => {
    try {
        const totalProducts = await Product.countDocuments();

        const totalOrders = await Order.countDocuments();

        const revenueResult = await Order.aggregate([
            {
                $match: {
                    status: { $ne: "Cancelled" }
                }
            },
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$totalAmount" }
                }
            }
        ]);

        const totalRevenue = revenueResult[0]?.totalRevenue || 0;

        const lowStockProducts = await Product.find({
            $expr: {
                $lte: ["$quantity", "$lowStockThreshold"]
            }
        }).select("name sku quantity lowStockThreshold");

        res.status(200).json({
            success: true,
            stats: {
                totalProducts,
                totalOrders,
                totalRevenue,
                lowStockCount: lowStockProducts.length
            },
            lowStockProducts
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard statistics",
            error: error.message
        });
    }
};

module.exports = { getDashboardStats };