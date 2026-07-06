const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: String,
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String, trim: true },
  },
  { timestamps: true }
);

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    type: {
      type: String,
      enum: ["apartment", "villa", "house", "office", "plot"],
      required: true,
    },
    listingType: {
      type: String,
      enum: ["sale", "rent"],
      default: "sale",
    },
    price: { type: Number, required: true },
    bhk: { type: Number, default: 1 },
    bathrooms: { type: Number, default: 1 },
    areaSqft: { type: Number, required: true },
    location: {
      city: { type: String, required: true },
      state: { type: String, required: true },
      address: { type: String, default: "" },
      lat: Number,
      lng: Number,
    },
    images: [{ type: String, required: true }],
    amenities: [{ type: String }],
    nearbySchools: [{ name: String, distanceKm: Number }],
    nearbyHospitals: [{ name: String, distanceKm: Number }],
    agent: {
      name: String,
      phone: String,
      email: String,
      avatar: String,
    },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    isFeatured: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["available", "sold", "rented", "pending"],
      default: "available",
    },
    reviews: [reviewSchema],
    averageRating: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Recalculate the average rating whenever a review is added/removed
propertySchema.methods.recalculateRating = function () {
  if (this.reviews.length === 0) {
    this.averageRating = 0;
  } else {
    const total = this.reviews.reduce((sum, r) => sum + r.rating, 0);
    this.averageRating = Math.round((total / this.reviews.length) * 10) / 10;
  }
};

propertySchema.index({ title: "text", description: "text", "location.city": "text" });

module.exports = mongoose.model("Property", propertySchema);
