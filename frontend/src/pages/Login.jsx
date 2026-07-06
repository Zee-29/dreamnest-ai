import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMail, FiLock } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate(location.state?.from || "/");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't log you in. Check your email and password.");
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
        <h1 className="text-3xl font-semibold text-plum-dark mb-2">Welcome back</h1>
        <p className="text-plum-dark/60 mb-8">Log in to pick up where you left off.</p>

        {error && (
          <p className="bg-rose-light text-plum-dark text-sm px-4 py-3 rounded-2xl mb-6" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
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
                autoComplete="current-password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="flex-1 bg-transparent outline-none"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Link to="/forgot-password" className="text-sm text-plum hover:underline">Forgot password?</Link>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="text-center text-sm text-plum-dark/60 mt-8">
          New to DreamNest? <Link to="/register" className="text-plum font-semibold hover:underline">Create an account</Link>
        </p>

        <div className="mt-6 pt-6 border-t border-plum/10 text-xs text-plum-dark/50 text-center">
          Demo logins (after running <code className="font-mono">npm run seed</code> on the backend):<br />
          admin@dreamnest.ai / admin123 · seller@dreamnest.ai / seller123 · buyer@dreamnest.ai / buyer123
        </div>
      </motion.div>
    </section>
  );
};

export default Login;
