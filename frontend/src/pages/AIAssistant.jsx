import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { FiSend } from "react-icons/fi";
import { BsStars } from "react-icons/bs";
import ChatMessage from "../components/ai/ChatMessage";
import TypingIndicator from "../components/ai/TypingIndicator";
import { aiService } from "../services";

const suggestedPrompts = [
  "2BHK under ₹60 lakh in Pune",
  "3BHK villa for sale in Mumbai",
  "1BHK for rent near Bangalore",
  "Office space in Pune under ₹1 lakh/month",
];

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! Tell me what you're looking for — city, budget, bedrooms, whatever you've got — and I'll find matching homes. Try something like \"2BHK under 60 lakh in Pune.\"",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const res = await aiService.recommend(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: res.reply,
          properties: res.data,
          mockMode: res.mockMode,
        },
      ]);
    } catch (err) {
      setError("Couldn't reach the AI assistant — make sure the backend is running.");
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Hmm, I couldn't process that. Is the backend server running?" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <section className="max-w-4xl mx-auto px-6 py-10">
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-2 text-sm font-mono font-semibold text-plum bg-butter-light px-4 py-1.5 rounded-full mb-4">
          <BsStars /> Conversational property search
        </span>
        <h1 className="text-3xl md:text-4xl font-semibold text-plum-dark">Just tell me what you want</h1>
        <p className="text-plum-dark/60 mt-2">No filters. No forms. Just describe your dream home.</p>
      </div>

      <div className="glass-card p-6 md:p-8 flex flex-col" style={{ minHeight: "60vh" }}>
        <div className="flex-1 space-y-6 overflow-y-auto pr-1 mb-6" style={{ maxHeight: "55vh" }}>
          {messages.map((m, i) => (
            <ChatMessage key={i} {...m} />
          ))}
          {loading && <TypingIndicator />}
          <div ref={scrollRef} />
        </div>

        {messages.length <= 1 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => sendMessage(prompt)}
                className="text-xs font-medium bg-lilac-light text-plum-dark px-3 py-2 rounded-full hover:bg-lilac transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {error && (
          <p className="text-sm bg-rose-light text-plum-dark px-4 py-2 rounded-2xl mb-4" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex items-center gap-2 bg-white/60 rounded-full p-2 border border-plum/10">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. 2BHK under 60 lakh in Pune"
            className="flex-1 bg-transparent outline-none px-4 text-plum-dark placeholder:text-plum-dark/40"
          />
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading || !input.trim()}
            className="btn-primary !rounded-full !py-3 !px-5 flex items-center gap-2 disabled:opacity-50"
          >
            <FiSend />
          </motion.button>
        </form>
      </div>
    </section>
  );
};

export default AIAssistant;
