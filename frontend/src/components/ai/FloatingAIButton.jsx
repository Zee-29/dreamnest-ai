import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { BsStars } from "react-icons/bs";

/**
 * A small floating action button that jumps to the full AI Assistant page.
 * Hidden on the AI Assistant page itself since it would be redundant there.
 */
const FloatingAIButton = () => {
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname === "/ai-assistant") return null;

  return (
    <AnimatePresence>
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate("/ai-assistant")}
        aria-label="Ask the AI assistant"
        className="fixed bottom-6 right-6 z-40 bg-plum text-cream rounded-full px-5 py-4 shadow-glass-hover flex items-center gap-2 font-medium"
      >
        <BsStars className="text-lg" />
        <span className="hidden sm:inline text-sm">Ask AI</span>
      </motion.button>
    </AnimatePresence>
  );
};

export default FloatingAIButton;
