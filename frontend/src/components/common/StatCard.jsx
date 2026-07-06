const StatCard = ({ icon, label, value, accent = "bg-lilac-light" }) => (
  <div className="glass-card p-6 flex items-center gap-4">
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl text-plum-dark ${accent}`}>
      {icon}
    </div>
    <div>
      <p className="font-mono text-2xl font-bold text-plum-dark">{value}</p>
      <p className="text-sm text-plum-dark/60">{label}</p>
    </div>
  </div>
);

export default StatCard;
