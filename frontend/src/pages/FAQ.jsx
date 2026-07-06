import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

const faqs = [
  {
    q: "How does the AI property search actually work?",
    a: "You describe what you want in plain language — city, budget, bedrooms, anything — and the AI extracts those details and searches real listings for matches. No forms, no filters required, though you can still use filters if you prefer.",
  },
  {
    q: "Is DreamNest AI free to use?",
    a: "Yes, browsing, searching, and saving properties is completely free for buyers and renters. Sellers and agents can list properties for free as well during our launch period.",
  },
  {
    q: "How accurate are the property listings?",
    a: "Every listing on DreamNest AI comes from verified sellers or agents. We recommend always visiting a property and verifying details independently before making any commitment.",
  },
  {
    q: "Can I save searches and get notified about new matches?",
    a: "Yes — save any search from the property listing page, and revisit it anytime from your dashboard. Email notifications for new matches are on our roadmap.",
  },
  {
    q: "How is the EMI calculator's estimate calculated?",
    a: "It uses the standard reducing-balance EMI formula based on the loan amount, annual interest rate, and tenure you enter. It's meant for planning purposes — your actual lender's terms may vary.",
  },
  {
    q: "Can I list my own property for sale or rent?",
    a: "Yes, once you register as a seller, you'll get access to a property submission flow from your dashboard.",
  },
];

const FAQItem = ({ faq, isOpen, onClick }) => (
  <div className="glass-card overflow-hidden">
    <button
      onClick={onClick}
      className="w-full flex justify-between items-center gap-4 px-6 py-5 text-left"
      aria-expanded={isOpen}
    >
      <span className="font-medium text-plum-dark">{faq.q}</span>
      <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="text-plum shrink-0">
        <FiChevronDown />
      </motion.span>
    </button>
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="overflow-hidden"
        >
          <p className="px-6 pb-5 text-plum-dark/70 text-sm leading-relaxed">{faq.a}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-semibold text-plum-dark">Frequently asked questions</h1>
        <p className="text-plum-dark/60 mt-2">Everything you might be wondering, answered plainly.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <FAQItem key={faq.q} faq={faq} isOpen={openIndex === i} onClick={() => setOpenIndex(openIndex === i ? -1 : i)} />
        ))}
      </div>
    </section>
  );
};

export default FAQ;
