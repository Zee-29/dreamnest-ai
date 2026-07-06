import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend } from "react-icons/fi";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend endpoint for contact messages yet — this simulates the submission
    // so the UI is fully demoable. Wire this to a real /api/contact route when ready.
    setSent(true);
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-semibold text-plum-dark">Let's talk</h1>
        <p className="text-plum-dark/60 mt-2">Questions, feedback, or partnership ideas — we read everything.</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-2 space-y-5">
          <div className="glass-card p-6 flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-lilac-light flex items-center justify-center text-plum text-lg"><FiMail /></div>
            <div>
              <p className="text-xs text-plum-dark/50">Email</p>
              <p className="font-medium text-plum-dark">hello@dreamnest.ai</p>
            </div>
          </div>
          <div className="glass-card p-6 flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-rose-light flex items-center justify-center text-plum text-lg"><FiPhone /></div>
            <div>
              <p className="text-xs text-plum-dark/50">Phone</p>
              <p className="font-medium text-plum-dark">+91 98765 00000</p>
            </div>
          </div>
          <div className="glass-card p-6 flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-butter-light flex items-center justify-center text-plum text-lg"><FiMapPin /></div>
            <div>
              <p className="text-xs text-plum-dark/50">Office</p>
              <p className="font-medium text-plum-dark">Kolhapur, Maharashtra, India</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-3 glass-card p-8">
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <p className="text-2xl mb-2">🎉</p>
              <h3 className="font-semibold text-plum-dark text-lg mb-1">Message sent!</h3>
              <p className="text-plum-dark/60 text-sm">We'll get back to you within a day or two.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-plum-dark/70 block mb-1">Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-white/60 border border-plum/10 rounded-xl px-4 py-2.5 outline-none focus:border-plum/40"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-plum-dark/70 block mb-1">Email</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-white/60 border border-plum/10 rounded-xl px-4 py-2.5 outline-none focus:border-plum/40"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-plum-dark/70 block mb-1">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-white/60 border border-plum/10 rounded-xl px-4 py-2.5 outline-none focus:border-plum/40"
                />
              </div>
              <button type="submit" className="btn-primary flex items-center gap-2">
                <FiSend /> Send message
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
