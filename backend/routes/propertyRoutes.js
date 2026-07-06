const express = require("express");
const {
  getProperties,
  getFeaturedProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  addReview,
  toggleFavorite,
} = require("../controllers/propertyController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getProperties);
router.get("/featured", getFeaturedProperties);
router.get("/:id", getPropertyById);

router.post("/", protect, authorize("seller", "admin"), createProperty);
router.put("/:id", protect, authorize("seller", "admin"), updateProperty);
router.delete("/:id", protect, authorize("seller", "admin"), deleteProperty);

router.post("/:id/reviews", protect, addReview);
router.post("/:id/favorite", protect, toggleFavorite);

module.exports = router;
