const crypto = require("crypto");
const asyncHandler = require("../utils/asyncHandler");
const generateToken = require("../utils/generateToken");
const User = require("../models/User");

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Please provide name, email and password");
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("An account with this email already exists");
  }

  // Only allow buyer/seller at signup - admin accounts should be created manually/seeded
  const safeRole = ["buyer", "seller"].includes(role) ? role : "buyer";

  const user = await User.create({ name, email, password, role: safeRole });

  res.status(201).json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      token: generateToken(user._id, user.role),
    },
  });
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error("Please provide email and password");
  }

  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  res.json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      token: generateToken(user._id, user.role),
    },
  });
});

// @desc    Get currently logged-in user's profile
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, data: req.user });
});

// @desc    Update profile (name, phone, avatar)
// @route   PUT /api/auth/me
// @access  Private
const updateMe = asyncHandler(async (req, res) => {
  const fields = ["name", "phone", "avatar"];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) {
      req.user[field] = req.body[field];
    }
  });
  await req.user.save();
  res.json({ success: true, data: req.user });
});

// @desc    Request a password reset (returns a reset token)
//          In production this token would be emailed to the user;
//          here we return it directly so the frontend "Forgot Password" UI can work end-to-end.
// @route   POST /api/auth/forgot-password
// @access  Public
const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });

  if (!user) {
    res.status(404);
    throw new Error("No account found with this email");
  }

  const resetToken = crypto.randomBytes(20).toString("hex");
  user.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");
  user.resetPasswordExpires = Date.now() + 30 * 60 * 1000; // 30 minutes
  await user.save();

  // TODO: integrate an email service (e.g. SendGrid, Resend) to send this token.
  res.json({
    success: true,
    message: "Password reset token generated",
    resetToken, // exposed here for demo/portfolio purposes only
  });
});

// @desc    Reset password using a token from forgotPassword
// @route   POST /api/auth/reset-password/:token
// @access  Public
const resetPassword = asyncHandler(async (req, res) => {
  const hashedToken = crypto.createHash("sha256").update(req.params.token).digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: Date.now() },
  });

  if (!user) {
    res.status(400);
    throw new Error("Reset token is invalid or has expired");
  }

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  res.json({ success: true, message: "Password updated successfully" });
});

// @desc    Get the logged-in user's favorited properties (populated, not just IDs)
// @route   GET /api/auth/favorites
// @access  Private
const getFavorites = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate("favorites");
  res.json({ success: true, data: user.favorites });
});

// @desc    Save a search (label + query text + filter object) for later reuse
// @route   POST /api/auth/saved-searches
// @access  Private
const addSavedSearch = asyncHandler(async (req, res) => {
  const { label, query, filters } = req.body;
  const user = await User.findById(req.user._id);

  user.savedSearches.unshift({ label: label || query || "Untitled search", query, filters });
  await user.save();

  res.status(201).json({ success: true, data: user.savedSearches });
});

// @desc    Delete a saved search
// @route   DELETE /api/auth/saved-searches/:searchId
// @access  Private
const deleteSavedSearch = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  user.savedSearches = user.savedSearches.filter(
    (s) => s._id.toString() !== req.params.searchId
  );
  await user.save();
  res.json({ success: true, data: user.savedSearches });
});

module.exports = {
  registerUser,
  loginUser,
  getMe,
  updateMe,
  forgotPassword,
  resetPassword,
  getFavorites,
  addSavedSearch,
  deleteSavedSearch,
};
