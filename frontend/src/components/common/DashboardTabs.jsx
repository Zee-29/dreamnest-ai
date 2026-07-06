const tabs = [
  { id: "overview", label: "Overview" },
  { id: "favorites", label: "Favorites" },
  { id: "searches", label: "Saved Searches" },
  { id: "profile", label: "Profile" },
];

const DashboardTabs = ({ active, onChange }) => (
  <nav className="glass-card p-3 flex md:flex-col gap-2 overflow-x-auto md:overflow-visible">
    {tabs.map((tab) => (
      <button
        key={tab.id}
        onClick={() => onChange(tab.id)}
        className={`px-4 py-2.5 rounded-2xl text-sm font-medium text-left whitespace-nowrap transition-colors ${
          active === tab.id ? "bg-plum text-cream" : "text-plum-dark/70 hover:bg-white/60"
        }`}
      >
        {tab.label}
      </button>
    ))}
  </nav>
);

export default DashboardTabs;
