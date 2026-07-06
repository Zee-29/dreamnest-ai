import { useEffect, useState } from "react";
import { FiUsers, FiHome, FiDollarSign, FiCheckCircle } from "react-icons/fi";
import StatCard from "../components/common/StatCard";
import ListingsChart from "../components/admin/ListingsChart";
import UserTable from "../components/admin/UserTable";
import { adminService } from "../services";

const formatCurrency = (n) => {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
};

const Admin = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = () => {
    setLoading(true);
    Promise.all([adminService.getStats(), adminService.getUsers()])
      .then(([statsRes, usersRes]) => {
        setStats(statsRes.data);
        setUsers(usersRes.data);
      })
      .catch(() => setError("Couldn't load admin data — make sure the backend is running and you're logged in as an admin."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRoleChange = async (id, role) => {
    await adminService.updateUserRole(id, role);
    setUsers((prev) => prev.map((u) => (u._id === id ? { ...u, role } : u)));
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Delete this user? This can't be undone.")) return;
    await adminService.deleteUser(id);
    setUsers((prev) => prev.filter((u) => u._id !== id));
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-plum/20 border-t-plum rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6">
        <p className="glass-card p-8 text-center text-plum-dark/70 max-w-md">{error}</p>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-semibold text-plum-dark">Admin dashboard</h1>
        <p className="text-plum-dark/60 mt-1">Everything happening on DreamNest AI, at a glance.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard icon={<FiUsers />} label="Total users" value={stats.totalUsers} accent="bg-lilac-light" />
        <StatCard icon={<FiHome />} label="Total properties" value={stats.totalProperties} accent="bg-rose-light" />
        <StatCard icon={<FiCheckCircle />} label="Properties sold" value={stats.totalSold} accent="bg-butter-light" />
        <StatCard icon={<FiDollarSign />} label="Total revenue" value={formatCurrency(stats.totalRevenue)} accent="bg-lilac-light" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-10">
        <div className="lg:col-span-2">
          <ListingsChart data={stats.monthlyListings} />
        </div>
        <div className="glass-card p-6">
          <h3 className="font-semibold text-plum-dark mb-4">User breakdown</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-plum-dark/70">Buyers</span>
              <span className="font-mono font-bold text-plum-dark">{stats.totalBuyers}</span>
            </div>
            <div className="w-full h-2 bg-lilac-light rounded-full overflow-hidden">
              <div
                className="h-full bg-plum rounded-full"
                style={{ width: `${(stats.totalBuyers / (stats.totalUsers || 1)) * 100}%` }}
              />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-plum-dark/70">Sellers</span>
              <span className="font-mono font-bold text-plum-dark">{stats.totalSellers}</span>
            </div>
            <div className="w-full h-2 bg-lilac-light rounded-full overflow-hidden">
              <div
                className="h-full bg-plum rounded-full"
                style={{ width: `${(stats.totalSellers / (stats.totalUsers || 1)) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-plum-dark mb-5">Manage users</h2>
        <UserTable users={users} onRoleChange={handleRoleChange} onDelete={handleDeleteUser} />
      </div>
    </section>
  );
};

export default Admin;
