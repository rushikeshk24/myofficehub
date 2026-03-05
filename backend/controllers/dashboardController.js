const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

// GET /api/dashboard
exports.getDashboardStats = async (req, res) => {
  try {
    const [totalUsers, totalProducts, totalOrders, revenueAgg] = await Promise.all([
      User.countDocuments(),
      Product.countDocuments(),
      Order.countDocuments(),
      Order.aggregate([
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: '$totalAmount' },
          },
        },
      ]),
    ]);

    const revenue = revenueAgg[0]?.totalRevenue || 0;

    return res.json({
      totalUsers,
      totalProducts,
      totalOrders,
      revenue,
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

