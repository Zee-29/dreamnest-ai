const asyncHandler = require("../utils/asyncHandler");
const Property = require("../models/Property");
const User = require("../models/User");

// @desc    Get all properties with search / filter / pagination
// @route   GET /api/properties
// @access  Public
// Supported query params: keyword, city, type, listingType, minPrice, maxPrice, bhk, page, limit
const getProperties = asyncHandler(async (req, res) => {
  const {
    keyword,
    city,
    type,
    listingType,
    minPrice,
    maxPrice,
    bhk,
    page = 1,
    limit = 12,
  } = req.query;

  const filter = {};

  if (keyword) filter.$text = { $search: keyword };
  if (city) filter["location.city"] = new RegExp(city, "i");
  if (type) filter.type = type;
  if (listingType) filter.listingType = listingType;
  if (bhk) filter.bhk = Number(bhk);
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [properties, total] = await Promise.all([
    Property.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Property.countDocuments(filter),
  ]);

  res.json({
    success: true,
    count: properties.length,
    total,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
    data: properties,
  });
});

// @desc    Get featured properties (for landing page)
// @route   GET /api/properties/featured
// @access  Public
const getFeaturedProperties = asyncHandler(async (req, res) => {
  const properties = await Property.find({ isFeatured: true }).limit(6);
  res.json({ success: true, data: properties });
});

// @desc    Get a single property by id
// @route   GET /api/properties/:id
// @access  Public
const getPropertyById = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.params.id).populate(
    "reviews.user",
    "name avatar"
  );

  if (!property) {
    res.status(404);
    throw new Error("Property not found");
  }

  res.json({ success: true, data: property });
});

// @desc    Create a property (seller/admin)
// @route   POST /api/properties
// @access  Private (seller, admin)
const createProperty = asyncHandler(async (req, res) => {
  const property = await Property.create({ ...req.body, owner: req.user._id });
  res.status(201).json({ success: true, data: property });
});

// @desc    Update a property (owner or admin only)
// @route   PUT /api/properties/:id
// @access  Private (seller who owns it, or admin)
const updateProperty = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.params.id);

  if (!property) {
    res.status(404);
    throw new Error("Property not found");
  }

  const isOwner = property.owner && property.owner.toString() === req.user._id.toString();
  if (!isOwner && req.user.role !== "admin") {
    res.status(403);
    throw new Error("You are not allowed to edit this property");
  }

  Object.assign(property, req.body);
  await property.save();

  res.json({ success: true, data: property });
});

// @desc    Delete a property (owner or admin only)
// @route   DELETE /api/properties/:id
// @access  Private (seller who owns it, or admin)
const deleteProperty = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.params.id);

  if (!property) {
    res.status(404);
    throw new Error("Property not found");
  }

  const isOwner = property.owner && property.owner.toString() === req.user._id.toString();
  if (!isOwner && req.user.role !== "admin") {
    res.status(403);
    throw new Error("You are not allowed to delete this property");
  }

  await property.deleteOne();
  res.json({ success: true, message: "Property deleted" });
});

// @desc    Add a review to a property
// @route   POST /api/properties/:id/reviews
// @access  Private
const addReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const property = await Property.findById(req.params.id);

  if (!property) {
    res.status(404);
    throw new Error("Property not found");
  }

  const alreadyReviewed = property.reviews.find(
    (r) => r.user.toString() === req.user._id.toString()
  );
  if (alreadyReviewed) {
    res.status(400);
    throw new Error("You have already reviewed this property");
  }

  property.reviews.push({
    user: req.user._id,
    name: req.user.name,
    rating: Number(rating),
    comment,
  });
  property.recalculateRating();
  await property.save();

  res.status(201).json({ success: true, data: property });
});

// @desc    Toggle a property in the logged-in user's favorites
// @route   POST /api/properties/:id/favorite
// @access  Private
const toggleFavorite = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const propertyId = req.params.id;

  const index = user.favorites.findIndex((id) => id.toString() === propertyId);
  let isFavorited;

  if (index > -1) {
    user.favorites.splice(index, 1);
    isFavorited = false;
  } else {
    user.favorites.push(propertyId);
    isFavorited = true;
  }

  await user.save();
  res.json({ success: true, isFavorited, favorites: user.favorites });
});

module.exports = {
  getProperties,
  getFeaturedProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  addReview,
  toggleFavorite,
};
