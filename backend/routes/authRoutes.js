const express = require("express");
const {
  registerUser,
  loginUser,
  getMe,
  updateMe,
  forgotPassword,
  resetPassword,
  getFavorites,
  addSavedSearch,
  deleteSavedSearch,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

router.get("/me", protect, getMe);
router.put("/me", protect, updateMe);
router.get("/favorites", protect, getFavorites);
router.post("/saved-searches", protect, addSavedSearch);
router.delete("/saved-searches/:searchId", protect, deleteSavedSearch);

module.exports = router;
