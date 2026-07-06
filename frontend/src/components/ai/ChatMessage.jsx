import { motion } from "framer-motion";
import { BsStars } from "react-icons/bs";
import { FiUser } from "react-icons/fi";
import PropertyCard from "../property/PropertyCard";

const ChatMessage = ({ role, text, properties, mockMode }) => {
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}
    >
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
          isUser ? "bg-plum text-cream" : "bg-butter text-plum-dark"
        }`}
      >
        {isUser ? <FiUser /> : <BsStars />}
      </div>

      <div className={`max-w-[80%] ${isUser ? "items-end" : "items-start"} flex flex-col gap-3`}>
        <div
          className={`px-5 py-3 rounded-3xl text-sm leading-relaxed ${
            isUser
              ? "bg-plum text-cream rounded-tr-md"
              : "glass-card !shadow-none !rounded-3xl rounded-tl-md text-plum-dark"
          }`}
        >
          {text}
          {!isUser && mockMode && (
            <p className="text-xs text-plum-dark/50 mt-2 font-mono">
              (running in mock mode — add an OpenAI key for full conversational AI)
            </p>
          )}
        </div>

        {properties?.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-4 w-full">
            {properties.map((p, i) => (
              <PropertyCard key={p._id} property={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ChatMessage;
