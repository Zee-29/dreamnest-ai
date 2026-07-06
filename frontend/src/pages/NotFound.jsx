import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NotFound = () => (
  <section className="min-h-[75vh] flex flex-col items-center justify-center text-center px-6 bg-warm-gradient">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <p className="font-mono text-8xl font-bold text-plum/30 mb-4">404</p>
      <h1 className="text-3xl font-semibold text-plum-dark mb-3">This address doesn't exist</h1>
      <p className="text-plum-dark/60 mb-8 max-w-md mx-auto">
        Even our AI couldn't find this page. Let's get you back to somewhere real.
      </p>
      <Link to="/" className="btn-primary">Back to home</Link>
    </motion.div>
  </section>
);

export default NotFound;
