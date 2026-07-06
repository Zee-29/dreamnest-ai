import { Link } from "react-router-dom";
import { FiInstagram, FiTwitter, FiLinkedin, FiHome } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-plum-dark text-cream/90 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 text-2xl font-display font-bold text-cream mb-3">
            <FiHome className="text-rose" />
            DreamNest <span className="text-xs font-mono bg-butter text-plum-dark px-2 py-1 rounded-full">AI</span>
          </div>
          <p className="text-cream/60 text-sm leading-relaxed">
            Your next home, found by conversation — not endless scrolling. Real listings, real people, an AI that actually gets it.
          </p>
          <div className="flex gap-4 mt-5 text-xl">
            <a href="#" aria-label="Instagram" className="hover:text-rose transition-colors"><FiInstagram /></a>
            <a href="#" aria-label="Twitter" className="hover:text-rose transition-colors"><FiTwitter /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-rose transition-colors"><FiLinkedin /></a>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-cream mb-4">Explore</h4>
          <ul className="space-y-2 text-sm text-cream/60">
            <li><Link to="/properties" className="hover:text-rose transition-colors">Browse properties</Link></li>
            <li><Link to="/ai-assistant" className="hover:text-rose transition-colors">Ask the AI</Link></li>
            <li><Link to="/mortgage-calculator" className="hover:text-rose transition-colors">EMI calculator</Link></li>
            <li><Link to="/favorites" className="hover:text-rose transition-colors">Saved homes</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-cream mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-cream/60">
            <li><Link to="/about" className="hover:text-rose transition-colors">About us</Link></li>
            <li><Link to="/contact" className="hover:text-rose transition-colors">Contact</Link></li>
            <li><Link to="/faq" className="hover:text-rose transition-colors">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-cream mb-4">Legal</h4>
          <ul className="space-y-2 text-sm text-cream/60">
            <li><Link to="/privacy" className="hover:text-rose transition-colors">Privacy policy</Link></li>
            <li><Link to="/terms" className="hover:text-rose transition-colors">Terms of service</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10 py-6 text-center text-xs text-cream/40">
        © {new Date().getFullYear()} DreamNest AI. Built with React, Node.js & a little bit of magic.
      </div>
    </footer>
  );
};

export default Footer;
