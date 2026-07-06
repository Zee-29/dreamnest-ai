const asyncHandler = require("../utils/asyncHandler");
const User = require("../models/User");
const Property = require("../models/Property");

// @desc    Get dashboard stats + chart data for admin
// @route   GET /api/admin/stats
// @access  Private (admin)
const getStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalProperties, totalBuyers, totalSellers, totalSold] = await Promise.all([
    User.countDocuments(),
    Property.countDocuments(),
    User.countDocuments({ role: "buyer" }),
    User.countDocuments({ role: "seller" }),
    Property.countDocuments({ status: "sold" }),
  ]);

  // Properties added per month for the last 6 months (simple chart data for Recharts)
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
  sixMonthsAgo.setDate(1);

  const monthly = await Property.aggregate([
    { $match: { createdAt: { $gte: sixMonthsAgo } } },
    {
      $group: {
        _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } },
        count: { $sum: 1 },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);

  const revenueAgg = await Property.aggregate([
    { $match: { status: "sold" } },
    { $group: { _id: null, total: { $sum: "$price" } } },
  ]);

  res.json({
    success: true,
    data: {
      totalUsers,
      totalProperties,
      totalBuyers,
      totalSellers,
      totalSold,
      totalRevenue: revenueAgg[0]?.total || 0,
      monthlyListings: monthly.map((m) => ({
        month: `${m._id.month}/${m._id.year}`,
        count: m.count,
      })),
    },
  });
});

// @desc    List all users (admin)
// @route   GET /api/admin/users
const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password");
  res.json({ success: true, data: users });
});

// @desc    Update a user's role (admin)
// @route   PUT /api/admin/users/:id/role
const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  if (!["buyer", "seller", "admin"].includes(role)) {
    res.status(400);
    throw new Error("Invalid role");
  }

  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  user.role = role;
  await user.save();
  res.json({ success: true, data: user });
});

// @desc    Delete a user (admin)
// @route   DELETE /api/admin/users/:id
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  await user.deleteOne();
  res.json({ success: true, message: "User deleted" });
});

module.exports = { getStats, getAllUsers, updateUserRole, deleteUser };
