import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiLock } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "buyer" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 6) {
      setError("Password needs to be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      await register(form.name, form.email, form.password, form.role);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't create your account. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-warm-gradient px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card w-full max-w-md p-10"
      >
        <h1 className="text-3xl font-semibold text-plum-dark mb-2">Create your account</h1>
        <p className="text-plum-dark/60 mb-8">It takes less than a minute.</p>

        {error && (
          <p className="bg-rose-light text-plum-dark text-sm px-4 py-3 rounded-2xl mb-6" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="text-sm font-medium text-plum-dark/80 mb-1 block">Full name</label>
            <div className="flex items-center gap-2 bg-white/60 rounded-2xl px-4 py-3 border border-plum/10 focus-within:border-plum/40">
              <FiUser className="text-plum-dark/40" />
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="flex-1 bg-transparent outline-none"
                placeholder="Your name"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-medium text-plum-dark/80 mb-1 block">Email</label>
            <div className="flex items-center gap-2 bg-white/60 rounded-2xl px-4 py-3 border border-plum/10 focus-within:border-plum/40">
              <FiMail className="text-plum-dark/40" />
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="flex-1 bg-transparent outline-none"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="text-sm font-medium text-plum-dark/80 mb-1 block">Password</label>
            <div className="flex items-center gap-2 bg-white/60 rounded-2xl px-4 py-3 border border-plum/10 focus-within:border-plum/40">
              <FiLock className="text-plum-dark/40" />
              <input
                id="password"
                type="password"
                required
                autoComplete="new-password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="flex-1 bg-transparent outline-none"
                placeholder="At least 6 characters"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-plum-dark/80 mb-2 block">I am a...</label>
            <div className="grid grid-cols-2 gap-3">
              {["buyer", "seller"].map((r) => (
                <button
                  type="button"
                  key={r}
                  onClick={() => setForm({ ...form, role: r })}
                  className={`py-2.5 rounded-2xl border font-medium capitalize transition-colors ${
                    form.role === r
                      ? "bg-plum text-cream border-plum"
                      : "bg-white/60 border-plum/10 text-plum-dark/70"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="text-center text-sm text-plum-dark/60 mt-8">
          Already have an account? <Link to="/login" className="text-plum font-semibold hover:underline">Log in</Link>
        </p>
      </motion.div>
    </section>
  );
};

export default Register;
