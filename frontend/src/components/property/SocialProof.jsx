import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiStar } from "react-icons/fi";

const testimonials = [
  {
    name: "Ananya Kulkarni",
    role: "Bought a 2BHK in Pune",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&q=80",
    quote: "I described what I wanted in one sentence and the AI found three homes that actually matched. Saved me weeks of scrolling.",
  },
  {
    name: "Rohan Deshpande",
    role: "Rented an office in Hinjewadi",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&q=80",
    quote: "The EMI calculator and nearby-amenities info meant I didn't need to call the agent for basic questions.",
  },
  {
    name: "Meera Iyer",
    role: "First-time buyer, Kolhapur",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&q=80",
    quote: "As someone who knew nothing about real estate, the conversational search felt way less intimidating than filter forms.",
  },
];

export const Testimonials = () => (
  <section className="max-w-7xl mx-auto px-6 py-20">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-semibold text-plum-dark mb-3">People who found their place</h2>
      <p className="text-plum-dark/60">Real stories from real movers.</p>
    </div>
    <div className="grid md:grid-cols-3 gap-8">
      {testimonials.map((t, i) => (
        <motion.div
          key={t.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="glass-card p-8"
        >
          <div className="flex text-butter-dark mb-4">
            {Array.from({ length: 5 }).map((_, idx) => <FiStar key={idx} fill="currentColor" />)}
          </div>
          <p className="text-plum-dark/80 mb-6 italic">"{t.quote}"</p>
          <div className="flex items-center gap-3">
            <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover" />
            <div>
              <p className="font-semibold text-sm text-plum-dark">{t.name}</p>
              <p className="text-xs text-plum-dark/60">{t.role}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export const CallToAction = () => (
  <section className="max-w-7xl mx-auto px-6 pb-20">
    <div className="relative bg-warm-gradient rounded-4xl overflow-hidden p-12 md:p-16 text-center">
      <div className="absolute -top-16 -right-16 w-72 h-72 bg-white/30 rounded-full blur-3xl" />
      <h2 className="relative text-3xl md:text-5xl font-semibold text-plum-dark mb-5 max-w-2xl mx-auto">
        Your future home is one conversation away
      </h2>
      <p className="relative text-plum-dark/70 mb-8 max-w-xl mx-auto">
        Join thousands who skipped the scroll and just asked.
      </p>
      <div className="relative flex flex-wrap justify-center gap-4">
        <Link to="/register" className="btn-primary">Create free account</Link>
        <Link to="/ai-assistant" className="btn-secondary">Ask the AI first</Link>
      </div>
    </div>
  </section>
);
