import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiSearch, FiMapPin } from "react-icons/fi";

const Hero = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(query ? `/properties?keyword=${encodeURIComponent(query)}` : "/properties");
  };

  return (
    <section className="relative overflow-hidden bg-warm-gradient">
      {/* Ambient blobs for atmosphere */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-rose/40 rounded-full blur-3xl" />
      <div className="absolute top-40 -right-24 w-96 h-96 bg-butter/50 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-28 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block bg-white/60 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-mono font-semibold text-plum mb-6">
            🤖 Powered by conversational AI
          </span>
          <h1 className="text-5xl md:text-6xl font-display font-semibold text-plum-dark leading-[1.1] mb-6">
            Find your <span className="gradient-text italic">person-shaped</span> home
          </h1>
          <p className="text-lg text-plum-dark/70 mb-8 max-w-lg">
            Skip the endless scrolling. Just tell DreamNest what you want — "2BHK under 60 lakh in Pune" — and let the AI do the searching.
          </p>

          <form onSubmit={handleSearch} className="glass-card !rounded-full p-2 flex items-center gap-2 max-w-lg">
            <FiMapPin className="text-plum ml-4 text-xl shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try 'apartments in Kolhapur'"
              className="flex-1 bg-transparent outline-none text-plum-dark placeholder:text-plum-dark/40 py-2"
            />
            <button type="submit" className="btn-primary !rounded-full flex items-center gap-2 !py-3">
              <FiSearch /> Search
            </button>
          </form>

          <div className="flex gap-8 mt-10">
            {[
              { value: "2,400+", label: "Listings" },
              { value: "180+", label: "Cities" },
              { value: "98%", label: "Happy movers" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-mono text-2xl font-bold text-plum-dark">{stat.value}</p>
                <p className="text-sm text-plum-dark/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="glass-card !rounded-4xl overflow-hidden p-3">
            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80"
              alt="Modern luxury living room with warm natural light"
              className="rounded-[1.5rem] w-full h-[480px] object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="absolute -bottom-6 -left-6 glass-card p-4 flex items-center gap-3 !rounded-3xl"
          >
            <img
              src="https://images.unsplash.com/photo-1560184897-ae75f418493e?w=100&q=80"
              alt=""
              className="w-12 h-12 rounded-2xl object-cover"
            />
            <div>
              <p className="font-semibold text-sm text-plum-dark">Cozy 1BHK</p>
              <p className="font-mono text-xs text-plum">₹18,000/mo</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
