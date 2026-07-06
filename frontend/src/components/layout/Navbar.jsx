import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiMenu, FiX, FiHeart, FiUser, FiHome } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

const navLinks = [
  { to: "/properties", label: "Explore" },
  { to: "/ai-assistant", label: "Ask AI" },
  { to: "/mortgage-calculator", label: "EMI Calculator" },
  { to: "/about", label: "About" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    `font-medium transition-colors hover:text-plum ${isActive ? "text-plum" : "text-plum-dark/70"}`;

  return (
    <header className="sticky top-0 z-50 glass-nav border-b border-white/40">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-2xl font-display font-bold text-plum-dark">
          <FiHome className="text-plum" />
          Dream<span className="gradient-text">Nest</span>
          <span className="text-xs font-mono bg-butter text-plum-dark px-2 py-1 rounded-full ml-1">AI</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Link to="/favorites" className="p-2 rounded-full hover:bg-white/60 transition-colors" aria-label="Favorites">
                <FiHeart className="text-plum text-xl" />
              </Link>
              <Link
                to={user.role === "admin" ? "/admin" : "/dashboard"}
                className="p-2 rounded-full hover:bg-white/60 transition-colors flex items-center gap-2"
              >
                <FiUser className="text-plum text-xl" />
                <span className="text-sm font-medium">{user.name.split(" ")[0]}</span>
              </Link>
              <button onClick={handleLogout} className="btn-secondary !py-2 !px-4 text-sm">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary !py-2 !px-5 text-sm">
                Log in
              </Link>
              <Link to="/register" className="btn-primary !py-2 !px-5 text-sm">
                Get started
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden text-2xl text-plum-dark" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden glass-nav border-t border-white/40 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
          <div className="flex flex-col gap-3 pt-3 border-t border-white/40">
            {user ? (
              <>
                <Link to={user.role === "admin" ? "/admin" : "/dashboard"} className="btn-secondary text-center" onClick={() => setOpen(false)}>
                  My Dashboard
                </Link>
                <button onClick={handleLogout} className="btn-primary">
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary text-center" onClick={() => setOpen(false)}>
                  Log in
                </Link>
                <Link to="/register" className="btn-primary text-center" onClick={() => setOpen(false)}>
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
