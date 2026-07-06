import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMail, FiLock } from "react-icons/fi";
import { authService } from "../services";

const ForgotPassword = () => {
  const [step, setStep] = useState("request"); // request -> sent -> reset -> done
  const [email, setEmail] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRequest = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await authService.forgotPassword(email);
      // In production this token is emailed to the user rather than shown here.
      setResetToken(res.resetToken);
      setStep("sent");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't find an account with that email.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    if (newPassword.length < 6) {
      setError("Password needs to be at least 6 characters.");
      return;
    }
    setLoading(true);
    try {
      await authService.resetPassword(resetToken, newPassword);
      setStep("done");
    } catch (err) {
      setError(err.response?.data?.message || "That reset link is invalid or expired.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-warm-gradient px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-md p-10"
      >
        {step === "request" && (
          <>
            <h1 className="text-3xl font-semibold text-plum-dark mb-2">Forgot your password?</h1>
            <p className="text-plum-dark/60 mb-8">Enter your email and we'll send you a reset link.</p>
            {error && <p className="bg-rose-light text-plum-dark text-sm px-4 py-3 rounded-2xl mb-6">{error}</p>}
            <form onSubmit={handleRequest} className="space-y-4">
              <div className="flex items-center gap-2 bg-white/60 rounded-2xl px-4 py-3 border border-plum/10 focus-within:border-plum/40">
                <FiMail className="text-plum-dark/40" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 bg-transparent outline-none"
                />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
                {loading ? "Sending..." : "Send reset link"}
              </button>
            </form>
          </>
        )}

        {step === "sent" && (
          <>
            <h1 className="text-2xl font-semibold text-plum-dark mb-2">Check your email</h1>
            <p className="text-plum-dark/60 mb-6 text-sm">
              If an account exists for {email}, a reset link is on its way. For this demo, we've pre-filled the reset token below — in production this would only be delivered by email.
            </p>
            {error && <p className="bg-rose-light text-plum-dark text-sm px-4 py-3 rounded-2xl mb-6">{error}</p>}
            <form onSubmit={handleReset} className="space-y-4">
              <div className="flex items-center gap-2 bg-white/60 rounded-2xl px-4 py-3 border border-plum/10 focus-within:border-plum/40">
                <FiLock className="text-plum-dark/40" />
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New password"
                  className="flex-1 bg-transparent outline-none"
                />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
                {loading ? "Resetting..." : "Reset password"}
              </button>
            </form>
          </>
        )}

        {step === "done" && (
          <div className="text-center py-6">
            <p className="text-2xl mb-2">✅</p>
            <h2 className="text-xl font-semibold text-plum-dark mb-2">Password updated</h2>
            <p className="text-plum-dark/60 text-sm mb-6">You can now log in with your new password.</p>
            <Link to="/login" className="btn-primary inline-block">Go to login</Link>
          </div>
        )}

        {step !== "done" && (
          <p className="text-center text-sm text-plum-dark/60 mt-8">
            Remembered it? <Link to="/login" className="text-plum font-semibold hover:underline">Log in</Link>
          </p>
        )}
      </motion.div>
    </section>
  );
};

export default ForgotPassword;
