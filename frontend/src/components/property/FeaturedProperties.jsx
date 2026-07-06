import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import PropertyCard from "./PropertyCard";
import { PropertyGridSkeleton } from "./PropertySkeleton";
import { propertyService } from "../../services";

const FeaturedProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    propertyService
      .getFeatured()
      .then((res) => setProperties(res.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex flex-wrap justify-between items-end gap-4 mb-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold text-plum-dark mb-3">Featured this week</h2>
          <p className="text-plum-dark/60">Handpicked homes people can't stop asking about.</p>
        </div>
        <Link to="/properties" className="btn-secondary flex items-center gap-2">
          View all <FiArrowRight />
        </Link>
      </div>

      {loading && <PropertyGridSkeleton count={3} />}

      {!loading && error && (
        <p className="text-center text-plum-dark/60 py-10">
          Couldn't load featured properties right now — the backend might not be running yet.
        </p>
      )}

      {!loading && !error && properties.length === 0 && (
        <p className="text-center text-plum-dark/60 py-10">
          No featured properties yet — run <code className="font-mono bg-lilac-light px-2 py-1 rounded">npm run seed</code> in the backend to add demo listings.
        </p>
      )}

      {!loading && !error && properties.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, i) => (
            <PropertyCard key={property._id} property={property} index={i} />
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturedProperties;
