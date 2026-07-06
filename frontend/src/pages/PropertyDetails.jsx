import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMapPin, FiHeart, FiPhone, FiMail, FiCalendar, FiStar } from "react-icons/fi";
import { BiBed, BiBath, BiArea } from "react-icons/bi";
import { propertyService } from "../services";
import { useAuth } from "../context/AuthContext";

const formatPrice = (price, listingType) => {
  let display;
  if (price >= 10000000) display = `₹${(price / 10000000).toFixed(2)} Cr`;
  else if (price >= 100000) display = `₹${(price / 100000).toFixed(1)} L`;
  else display = `₹${price.toLocaleString("en-IN")}`;
  return listingType === "rent" ? `${display}/mo` : display;
};

const PropertyDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [loading, setLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [bookingSent, setBookingSent] = useState(false);

  const loadProperty = () => {
    setLoading(true);
    propertyService
      .getById(id)
      .then((res) => setProperty(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProperty();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError("");
    setSubmittingReview(true);
    try {
      await propertyService.addReview(id, reviewForm);
      setReviewForm({ rating: 5, comment: "" });
      loadProperty();
    } catch (err) {
      setReviewError(err.response?.data?.message || "Couldn't submit your review.");
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-plum/20 border-t-plum rounded-full animate-spin" />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-2xl font-semibold text-plum-dark mb-3">Property not found</h2>
        <p className="text-plum-dark/60 mb-6">It may have been sold, rented, or removed.</p>
        <Link to="/properties" className="btn-primary">Back to listings</Link>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      {/* Gallery */}
      <div className="grid md:grid-cols-4 gap-3 mb-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="md:col-span-3 h-[420px] rounded-4xl overflow-hidden">
          <img src={property.images[activeImg]} alt={property.title} className="w-full h-full object-cover" />
        </motion.div>
        <div className="grid grid-cols-4 md:grid-cols-1 gap-3">
          {property.images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveImg(i)}
              className={`h-24 md:h-[98px] rounded-2xl overflow-hidden border-2 ${activeImg === i ? "border-plum" : "border-transparent"}`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          {/* Title + price */}
          <div>
            <div className="flex justify-between items-start gap-4 flex-wrap">
              <div>
                <span className="text-xs font-mono font-bold uppercase bg-butter text-plum-dark px-3 py-1 rounded-full">
                  {property.listingType === "rent" ? "For Rent" : "For Sale"}
                </span>
                <h1 className="text-3xl md:text-4xl font-semibold text-plum-dark mt-3">{property.title}</h1>
                <p className="flex items-center gap-1 text-plum-dark/60 mt-2">
                  <FiMapPin /> {property.location.address ? `${property.location.address}, ` : ""}
                  {property.location.city}, {property.location.state}
                </p>
              </div>
              <p className="font-mono text-3xl font-bold text-plum">{formatPrice(property.price, property.listingType)}</p>
            </div>

            <div className="flex flex-wrap gap-6 mt-6 py-5 border-y border-plum/10 text-plum-dark/80">
              {property.bhk > 0 && <span className="flex items-center gap-2"><BiBed className="text-xl" /> {property.bhk} Bedrooms</span>}
              <span className="flex items-center gap-2"><BiBath className="text-xl" /> {property.bathrooms} Bathrooms</span>
              <span className="flex items-center gap-2"><BiArea className="text-xl" /> {property.areaSqft} sqft</span>
              {property.averageRating > 0 && (
                <span className="flex items-center gap-2"><FiStar className="text-xl text-butter-dark" fill="currentColor" /> {property.averageRating} ({property.reviews.length} reviews)</span>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <h2 className="text-xl font-semibold text-plum-dark mb-3">About this property</h2>
            <p className="text-plum-dark/70 leading-relaxed">{property.description}</p>
          </div>

          {/* Amenities */}
          {property.amenities?.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-plum-dark mb-4">Amenities</h2>
              <div className="flex flex-wrap gap-3">
                {property.amenities.map((a) => (
                  <span key={a} className="bg-lilac-light text-plum-dark text-sm px-4 py-2 rounded-full">{a}</span>
                ))}
              </div>
            </div>
          )}

          {/* Nearby */}
          {(property.nearbySchools?.length > 0 || property.nearbyHospitals?.length > 0) && (
            <div className="grid sm:grid-cols-2 gap-6">
              {property.nearbySchools?.length > 0 && (
                <div className="glass-card p-6">
                  <h3 className="font-semibold text-plum-dark mb-3">🏫 Nearby schools</h3>
                  <ul className="space-y-2 text-sm text-plum-dark/70">
                    {property.nearbySchools.map((s) => (
                      <li key={s.name} className="flex justify-between"><span>{s.name}</span><span className="font-mono">{s.distanceKm} km</span></li>
                    ))}
                  </ul>
                </div>
              )}
              {property.nearbyHospitals?.length > 0 && (
                <div className="glass-card p-6">
                  <h3 className="font-semibold text-plum-dark mb-3">🏥 Nearby hospitals</h3>
                  <ul className="space-y-2 text-sm text-plum-dark/70">
                    {property.nearbyHospitals.map((h) => (
                      <li key={h.name} className="flex justify-between"><span>{h.name}</span><span className="font-mono">{h.distanceKm} km</span></li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Map placeholder */}
          <div>
            <h2 className="text-xl font-semibold text-plum-dark mb-4">Location</h2>
            <div className="glass-card h-64 flex items-center justify-center text-plum-dark/50 text-sm">
              Map view — connect a Google Maps or Mapbox key to enable live maps at ({property.location.lat}, {property.location.lng})
            </div>
          </div>

          {/* Reviews */}
          <div>
            <h2 className="text-xl font-semibold text-plum-dark mb-4">Reviews</h2>
            <div className="space-y-4 mb-6">
              {property.reviews.length === 0 && <p className="text-plum-dark/60 text-sm">No reviews yet — be the first to share your thoughts.</p>}
              {property.reviews.map((r) => (
                <div key={r._id} className="glass-card p-5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-plum-dark text-sm">{r.name}</span>
                    <span className="flex text-butter-dark text-sm">
                      {Array.from({ length: r.rating }).map((_, i) => <FiStar key={i} fill="currentColor" />)}
                    </span>
                  </div>
                  <p className="text-plum-dark/70 text-sm">{r.comment}</p>
                </div>
              ))}
            </div>

            {user ? (
              <form onSubmit={handleReviewSubmit} className="glass-card p-6 space-y-3">
                {reviewError && <p className="text-sm bg-rose-light px-3 py-2 rounded-xl">{reviewError}</p>}
                <label className="text-sm font-medium text-plum-dark/80 block">Your rating</label>
                <select
                  value={reviewForm.rating}
                  onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
                  className="bg-white/60 border border-plum/10 rounded-xl px-3 py-2"
                >
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} star{n > 1 ? "s" : ""}</option>)}
                </select>
                <textarea
                  required
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                  placeholder="Share your experience..."
                  className="w-full bg-white/60 border border-plum/10 rounded-xl px-3 py-2 outline-none focus:border-plum/40"
                  rows={3}
                />
                <button type="submit" disabled={submittingReview} className="btn-primary text-sm !py-2.5 disabled:opacity-60">
                  {submittingReview ? "Submitting..." : "Submit review"}
                </button>
              </form>
            ) : (
              <p className="text-sm text-plum-dark/60">
                <Link to="/login" className="text-plum font-semibold hover:underline">Log in</Link> to leave a review.
              </p>
            )}
          </div>
        </div>

        {/* Sidebar: agent + booking */}
        <div className="space-y-6">
          <div className="glass-card p-6 sticky top-24">
            <h3 className="font-semibold text-plum-dark mb-4">Contact agent</h3>
            <div className="flex items-center gap-3 mb-5">
              <img src={property.agent?.avatar} alt={property.agent?.name} className="w-14 h-14 rounded-2xl object-cover" />
              <div>
                <p className="font-semibold text-plum-dark">{property.agent?.name}</p>
                <p className="text-xs text-plum-dark/60">Verified agent</p>
              </div>
            </div>
            <div className="space-y-2 text-sm text-plum-dark/70 mb-6">
              <p className="flex items-center gap-2"><FiPhone /> {property.agent?.phone}</p>
              <p className="flex items-center gap-2"><FiMail /> {property.agent?.email}</p>
            </div>

            {bookingSent ? (
              <p className="bg-lilac-light text-plum-dark text-sm px-4 py-3 rounded-2xl text-center">
                Visit request sent! The agent will reach out to confirm.
              </p>
            ) : (
              <button onClick={() => setBookingSent(true)} className="btn-primary w-full flex items-center justify-center gap-2">
                <FiCalendar /> Book a visit
              </button>
            )}

            <Link to="/mortgage-calculator" state={{ price: property.price }} className="btn-secondary w-full flex items-center justify-center gap-2 mt-3">
              Calculate EMI for this home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropertyDetails;
