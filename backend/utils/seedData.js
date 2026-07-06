// Run with: npm run seed
// Wipes existing Users/Properties and inserts demo data so the app looks alive immediately.
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");
const Property = require("../models/Property");

const users = [
  { name: "Admin User", email: "admin@dreamnest.ai", password: "admin123", role: "admin" },
  { name: "Riya Sharma", email: "seller@dreamnest.ai", password: "seller123", role: "seller" },
  { name: "Aarav Mehta", email: "buyer@dreamnest.ai", password: "buyer123", role: "buyer" },
];

const properties = [
  {
    title: "Luxury 3BHK Villa with Private Pool",
    description:
      "A stunning modern villa featuring floor-to-ceiling windows, a private pool, and landscaped gardens. Perfect for families seeking comfort and elegance.",
    type: "villa",
    listingType: "sale",
    price: 9500000,
    bhk: 3,
    bathrooms: 3,
    areaSqft: 2800,
    location: { city: "Pune", state: "Maharashtra", address: "Baner Road", lat: 18.5602, lng: 73.7797 },
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    ],
    amenities: ["Private Pool", "Garden", "24/7 Security", "Parking", "Gym"],
    nearbySchools: [{ name: "Vibgyor High School", distanceKm: 1.2 }],
    nearbyHospitals: [{ name: "Ruby Hall Clinic", distanceKm: 2.5 }],
    agent: { name: "Riya Sharma", phone: "+91 98765 43210", email: "seller@dreamnest.ai", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80" },
    isFeatured: true,
  },
  {
    title: "Modern 2BHK Apartment in City Center",
    description:
      "A beautifully designed 2BHK apartment with a modern kitchen, spacious balcony, and city skyline views. Close to malls, offices, and metro stations.",
    type: "apartment",
    listingType: "sale",
    price: 5800000,
    bhk: 2,
    bathrooms: 2,
    areaSqft: 1150,
    location: { city: "Pune", state: "Maharashtra", address: "Kharadi", lat: 18.5515, lng: 73.9430 },
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80",
    ],
    amenities: ["Modern Kitchen", "Balcony", "Elevator", "Parking"],
    nearbySchools: [{ name: "Podar International", distanceKm: 0.8 }],
    nearbyHospitals: [{ name: "Manipal Hospital", distanceKm: 1.9 }],
    agent: { name: "Riya Sharma", phone: "+91 98765 43210", email: "seller@dreamnest.ai", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80" },
    isFeatured: true,
  },
  {
    title: "Cozy 1BHK for Rent Near Tech Park",
    description:
      "Fully furnished 1BHK ideal for young professionals, walking distance to major IT parks with 24/7 water and power backup.",
    type: "apartment",
    listingType: "rent",
    price: 18000,
    bhk: 1,
    bathrooms: 1,
    areaSqft: 620,
    location: { city: "Bangalore", state: "Karnataka", address: "Whitefield", lat: 12.9698, lng: 77.7500 },
    images: [
      "https://images.unsplash.com/photo-1560184897-ae75f418493e?w=1200&q=80",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=1200&q=80",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1200&q=80",
    ],
    amenities: ["Furnished", "Power Backup", "Water Supply", "Security"],
    nearbySchools: [{ name: "Delhi Public School", distanceKm: 1.5 }],
    nearbyHospitals: [{ name: "Columbia Asia", distanceKm: 2.1 }],
    agent: { name: "Riya Sharma", phone: "+91 98765 43210", email: "seller@dreamnest.ai", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80" },
    isFeatured: false,
  },
  {
    title: "Spacious 4BHK Independent House",
    description:
      "An independent house with a private garden, home office space, and ample parking. Great for large or joint families.",
    type: "house",
    listingType: "sale",
    price: 12500000,
    bhk: 4,
    bathrooms: 4,
    areaSqft: 3200,
    location: { city: "Mumbai", state: "Maharashtra", address: "Powai", lat: 19.1176, lng: 72.9060 },
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=1200&q=80",
    ],
    amenities: ["Home Office", "Private Garden", "Parking for 3 Cars"],
    nearbySchools: [{ name: "Hiranandani Foundation School", distanceKm: 1.0 }],
    nearbyHospitals: [{ name: "Powai Hospital", distanceKm: 1.4 }],
    agent: { name: "Riya Sharma", phone: "+91 98765 43210", email: "seller@dreamnest.ai", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80" },
    isFeatured: true,
  },
  {
    title: "Premium Office Space in Business Hub",
    description:
      "A ready-to-move office space with modern interiors, meeting rooms, and high-speed internet infrastructure in a prime business district.",
    type: "office",
    listingType: "rent",
    price: 85000,
    bhk: 0,
    bathrooms: 2,
    areaSqft: 1800,
    location: { city: "Pune", state: "Maharashtra", address: "Hinjewadi", lat: 18.5912, lng: 73.7389 },
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80",
      "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=1200&q=80",
    ],
    amenities: ["Meeting Rooms", "High-Speed Internet", "Cafeteria", "Parking"],
    nearbySchools: [],
    nearbyHospitals: [{ name: "Aditya Birla Hospital", distanceKm: 3.0 }],
    agent: { name: "Riya Sharma", phone: "+91 98765 43210", email: "seller@dreamnest.ai", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80" },
    isFeatured: false,
  },
  {
    title: "Elegant 2BHK Apartment with Garden View",
    description:
      "Bright and airy 2BHK with large windows overlooking a landscaped garden, perfect for small families and first-time buyers.",
    type: "apartment",
    listingType: "sale",
    price: 4200000,
    bhk: 2,
    bathrooms: 2,
    areaSqft: 980,
    location: { city: "Kolhapur", state: "Maharashtra", address: "Rajarampuri", lat: 16.6950, lng: 74.2320 },
    images: [
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80",
    ],
    amenities: ["Garden View", "Parking", "Elevator", "Kids Play Area"],
    nearbySchools: [{ name: "St. Xavier's High School", distanceKm: 0.9 }],
    nearbyHospitals: [{ name: "CPR Hospital", distanceKm: 1.6 }],
    agent: { name: "Riya Sharma", phone: "+91 98765 43210", email: "seller@dreamnest.ai", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80" },
    isFeatured: true,
  },
];

const seed = async () => {
  await connectDB();

  console.log("🧹 Clearing existing data...");
  await User.deleteMany();
  await Property.deleteMany();

  console.log("👤 Creating users...");
  const createdUsers = await User.create(users);
  const seller = createdUsers.find((u) => u.role === "seller");

  console.log("🏠 Creating properties...");
  const propertiesWithOwner = properties.map((p) => ({ ...p, owner: seller._id }));
  await Property.insertMany(propertiesWithOwner);

  console.log("✅ Seed complete!");
  console.log("   Admin login:  admin@dreamnest.ai / admin123");
  console.log("   Seller login: seller@dreamnest.ai / seller123");
  console.log("   Buyer login:  buyer@dreamnest.ai / buyer123");

  mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
