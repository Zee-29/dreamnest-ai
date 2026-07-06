import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMapPin, FiHeart } from "react-icons/fi";
import { BiBed, BiBath, BiArea } from "react-icons/bi";
import { useAuth } from "../../context/AuthContext";
import { propertyService } from "../../services";

const formatPrice = (price, listingType) => {
  let display;
  if (price >= 10000000) display = `₹${(price / 10000000).toFixed(2)} Cr`;
  else if (price >= 100000) display = `₹${(price / 100000).toFixed(1)} L`;
  else display = `₹${price.toLocaleString("en-IN")}`;
  return listingType === "rent" ? `${display}/mo` : display;
};

const PropertyCard = ({ property, index = 0 }) => {
  const { user } = useAuth();

  const handleFavorite = async (e) => {
    e.preventDefault();
    if (!user) return;
    try {
      await propertyService.toggleFavorite(property._id);
    } catch (err) {
      console.error("Failed to toggle favorite", err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link to={`/properties/${property._id}`} className="group block glass-card overflow-hidden">
        <div className="relative h-56 overflow-hidden rounded-t-4xl">
          <img
            src={property.images?.[0]}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <span className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm text-plum-dark text-xs font-mono font-bold px-3 py-1 rounded-full uppercase">
            {property.listingType === "rent" ? "For Rent" : "For Sale"}
          </span>
          {user && (
            <button
              onClick={handleFavorite}
              aria-label="Save to favorites"
              className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-rose transition-colors"
            >
              <FiHeart className="text-plum-dark" />
            </button>
          )}
        </div>

        <div className="p-6">
          <p className="font-mono text-xl font-bold text-plum mb-1">
            {formatPrice(property.price, property.listingType)}
          </p>
          <h3 className="font-display text-lg font-semibold text-plum-dark mb-2 line-clamp-1">
            {property.title}
          </h3>
          <p className="flex items-center gap-1 text-sm text-plum-dark/60 mb-4">
            <FiMapPin className="shrink-0" />
            {property.location?.city}, {property.location?.state}
          </p>

          <div className="flex items-center gap-4 text-sm text-plum-dark/70 border-t border-plum/10 pt-4">
            {property.bhk > 0 && (
              <span className="flex items-center gap-1">
                <BiBed /> {property.bhk} BHK
              </span>
            )}
            <span className="flex items-center gap-1">
              <BiBath /> {property.bathrooms}
            </span>
            <span className="flex items-center gap-1">
              <BiArea /> {property.areaSqft} sqft
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PropertyCard;
