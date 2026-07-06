import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const categories = [
  { label: "Apartments", type: "apartment", img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&q=80" },
  { label: "Villas", type: "villa", img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=500&q=80" },
  { label: "Independent Houses", type: "house", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=80" },
  { label: "Office Spaces", type: "office", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80" },
];

const Categories = () => (
  <section className="max-w-7xl mx-auto px-6 py-20">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-semibold text-plum-dark mb-3">
        Whatever "home" means to you
      </h2>
      <p className="text-plum-dark/60">Four ways to start — or just tell the AI and skip the browsing.</p>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {categories.map((cat, i) => (
        <motion.div
          key={cat.type}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
        >
          <Link
            to={`/properties?type=${cat.type}`}
            className="group relative block h-48 rounded-4xl overflow-hidden shadow-glass"
          >
            <img
              src={cat.img}
              alt={cat.label}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-plum-dark/70 via-plum-dark/10 to-transparent" />
            <span className="absolute bottom-4 left-4 text-cream font-semibold">{cat.label}</span>
          </Link>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Categories;
