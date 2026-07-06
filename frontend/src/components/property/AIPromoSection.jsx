import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { BsStars } from "react-icons/bs";

const AIPromoSection = () => (
  <section className="max-w-7xl mx-auto px-6 py-20">
    <div className="glass-card !rounded-4xl grid lg:grid-cols-2 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="p-10 md:p-14 flex flex-col justify-center"
      >
        <span className="inline-flex items-center gap-2 text-sm font-mono font-semibold text-plum bg-butter-light w-fit px-4 py-1.5 rounded-full mb-5">
          <BsStars /> Meet your AI assistant
        </span>
        <h2 className="text-3xl md:text-4xl font-semibold text-plum-dark mb-4 leading-tight">
          Just talk to it like a friend who knows real estate
        </h2>
        <p className="text-plum-dark/70 mb-6">
          No filters to click through. Describe what you want in plain words and DreamNest's AI translates it into a real search — budget, city, bedrooms, all of it.
        </p>
        <div className="glass-card !rounded-2xl !shadow-none border border-plum/10 p-4 mb-6 font-mono text-sm text-plum-dark/80 italic">
          "I want a 2BHK under ₹60 lakh in Pune, close to a good school"
        </div>
        <Link to="/ai-assistant" className="btn-primary w-fit flex items-center gap-2">
          Try the AI assistant <FiArrowRight />
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative min-h-[320px]"
      >
        <img
          src="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&q=80"
          alt="Person relaxing at home browsing on a laptop"
          className="w-full h-full object-cover"
        />
      </motion.div>
    </div>
  </section>
);

export default AIPromoSection;
