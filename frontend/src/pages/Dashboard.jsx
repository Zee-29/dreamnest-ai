import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiHeart, FiBookmark, FiHome, FiSearch, FiTrash2, FiUser } from "react-icons/fi";
import { motion } from "framer-motion";
import StatCard from "../components/common/StatCard";
import DashboardTabs from "../components/common/DashboardTabs";
import PropertyCard from "../components/property/PropertyCard";
import { PropertyGridSkeleton } from "../components/property/PropertySkeleton";
import { authService } from "../services";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user, setUser } = useAuth();
  const location = useLocation();
  const [tab, setTab] = useState(location.pathname === "/favorites" ? "favorites" : "overview");
  const [favorites, setFavorites] = useState([]);
  const [loadingFavorites, setLoadingFavorites] = useState(true);
  const [profileForm, setProfileForm] = useState({ name: user?.name || "", phone: user?.phone || "" });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    authService
      .getFavorites()
      .then((res) => setFavorites(res.data))
      .finally(() => setLoadingFavorites(false));
  }, []);

  const handleDeleteSearch = async (id) => {
    const res = await authService.deleteSavedSearch(id);
    setUser({ ...user, savedSearches: res.data });
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setSavedMessage("");
    try {
      const res = await authService.updateMe(profileForm);
      const updated = { ...user, ...res.data };
      setUser(updated);
      localStorage.setItem("dreamnest_user", JSON.stringify(updated));
      setSavedMessage("Profile updated!");
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-semibold text-plum-dark">
          Hey {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-plum-dark/60 mt-1 capitalize">{user?.role} account</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <DashboardTabs active={tab} onChange={setTab} />
        </div>

        <div className="lg:col-span-3 space-y-8">
          {tab === "overview" && (
            <>
              <div className="grid sm:grid-cols-3 gap-5">
                <StatCard icon={<FiHeart />} label="Saved homes" value={favorites.length} accent="bg-rose-light" />
                <StatCard icon={<FiBookmark />} label="Saved searches" value={user?.savedSearches?.length || 0} accent="bg-butter-light" />
                <StatCard icon={<FiHome />} label="Account type" value={user?.role} accent="bg-lilac-light" />
              </div>
              <div className="glass-card p-8 text-center">
                <p className="text-plum-dark/70 mb-4">Not sure where to start? Ask the AI what you're looking for.</p>
                <Link to="/ai-assistant" className="btn-primary">Ask the AI assistant</Link>
              </div>
            </>
          )}

          {tab === "favorites" && (
            <div>
              <h2 className="text-xl font-semibold text-plum-dark mb-5">Your saved homes</h2>
              {loadingFavorites && <PropertyGridSkeleton count={3} />}
              {!loadingFavorites && favorites.length === 0 && (
                <div className="glass-card p-10 text-center">
                  <p className="text-plum-dark/60 mb-4">Nothing saved yet — tap the heart icon on any listing.</p>
                  <Link to="/properties" className="btn-secondary">Browse properties</Link>
                </div>
              )}
              {!loadingFavorites && favorites.length > 0 && (
                <div className="grid sm:grid-cols-2 gap-6">
                  {favorites.map((p, i) => <PropertyCard key={p._id} property={p} index={i} />)}
                </div>
              )}
            </div>
          )}

          {tab === "searches" && (
            <div>
              <h2 className="text-xl font-semibold text-plum-dark mb-5">Saved searches</h2>
              {(!user?.savedSearches || user.savedSearches.length === 0) ? (
                <div className="glass-card p-10 text-center">
                  <p className="text-plum-dark/60 mb-4">No saved searches yet — save one from the property listing page.</p>
                  <Link to="/properties" className="btn-secondary">Browse properties</Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {user.savedSearches.map((s) => (
                    <motion.div
                      key={s._id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="glass-card p-5 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <FiSearch className="text-plum shrink-0" />
                        <div>
                          <p className="font-medium text-plum-dark">{s.label}</p>
                          <p className="text-xs text-plum-dark/50 font-mono">
                            {Object.entries(s.filters || {}).map(([k, v]) => `${k}: ${v}`).join(" · ") || "No filters"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Link
                          to={`/properties?${new URLSearchParams(s.filters || {}).toString()}`}
                          className="btn-secondary !py-2 !px-4 text-sm"
                        >
                          Run again
                        </Link>
                        <button
                          onClick={() => handleDeleteSearch(s._id)}
                          aria-label="Delete saved search"
                          className="p-2.5 rounded-full hover:bg-rose-light text-plum-dark/60 transition-colors"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "profile" && (
            <div className="glass-card p-8 max-w-lg">
              <h2 className="text-xl font-semibold text-plum-dark mb-6 flex items-center gap-2">
                <FiUser /> Your profile
              </h2>
              {savedMessage && (
                <p className="bg-lilac-light text-plum-dark text-sm px-4 py-2 rounded-2xl mb-5">{savedMessage}</p>
              )}
              <form onSubmit={handleProfileSave} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-plum-dark/70 block mb-1">Name</label>
                  <input
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="w-full bg-white/60 border border-plum/10 rounded-xl px-3 py-2.5 outline-none focus:border-plum/40"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-plum-dark/70 block mb-1">Phone</label>
                  <input
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    className="w-full bg-white/60 border border-plum/10 rounded-xl px-3 py-2.5 outline-none focus:border-plum/40"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-plum-dark/70 block mb-1">Email</label>
                  <input
                    disabled
                    value={user?.email}
                    className="w-full bg-plum/5 border border-plum/10 rounded-xl px-3 py-2.5 text-plum-dark/50"
                  />
                </div>
                <button type="submit" disabled={savingProfile} className="btn-primary disabled:opacity-60">
                  {savingProfile ? "Saving..." : "Save changes"}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
