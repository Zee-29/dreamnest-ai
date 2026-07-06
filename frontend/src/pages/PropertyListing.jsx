import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { FiFilter, FiX, FiBookmark } from "react-icons/fi";
import PropertyCard from "../components/property/PropertyCard";
import { PropertyGridSkeleton } from "../components/property/PropertySkeleton";
import { propertyService, authService } from "../services";
import { useAuth } from "../context/AuthContext";

const PropertyListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [meta, setMeta] = useState({ page: 1, pages: 1, total: 0 });
  const [showFilters, setShowFilters] = useState(false);
  const [searchSaved, setSearchSaved] = useState(false);
  const { user } = useAuth();

  const [filters, setFilters] = useState({
    keyword: searchParams.get("keyword") || "",
    city: searchParams.get("city") || "",
    type: searchParams.get("type") || "",
    listingType: searchParams.get("listingType") || "",
    bhk: searchParams.get("bhk") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    page: searchParams.get("page") || 1,
  });

  const fetchProperties = useCallback(() => {
    setLoading(true);
    setError(false);
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ""));
    propertyService
      .getAll(params)
      .then((res) => {
        setProperties(res.data);
        setMeta({ page: res.page, pages: res.pages, total: res.total });
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [filters]);

  useEffect(() => {
    fetchProperties();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const applyFilters = (e) => {
    e?.preventDefault();
    const clean = { ...filters, page: 1 };
    setFilters(clean);
    setSearchParams(Object.fromEntries(Object.entries(clean).filter(([, v]) => v !== "")));
    setShowFilters(false);
  };

  const saveCurrentSearch = async () => {
    const activeFilters = Object.fromEntries(Object.entries(filters).filter(([k, v]) => v !== "" && k !== "page"));
    const label = [filters.bhk && `${filters.bhk}BHK`, filters.type, filters.city].filter(Boolean).join(" ") || "My search";
    try {
      await authService.addSavedSearch({ label, query: filters.keyword, filters: activeFilters });
      setSearchSaved(true);
      setTimeout(() => setSearchSaved(false), 2500);
    } catch (err) {
      console.error("Couldn't save search", err);
    }
  };

  const clearFilters = () => {
    const empty = { keyword: "", city: "", type: "", listingType: "", bhk: "", minPrice: "", maxPrice: "", page: 1 };
    setFilters(empty);
    setSearchParams({});
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-semibold text-plum-dark">Browse properties</h1>
          <p className="text-plum-dark/60 mt-1">{meta.total} homes waiting to be found</p>
        </div>
        <button onClick={() => setShowFilters(!showFilters)} className="btn-secondary flex items-center gap-2 md:hidden">
          <FiFilter /> Filters
        </button>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Filters sidebar */}
        <aside className={`lg:block ${showFilters ? "block" : "hidden"} lg:col-span-1`}>
          <form onSubmit={applyFilters} className="glass-card p-6 space-y-5 sticky top-24">
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-plum-dark">Filters</h2>
              <button type="button" onClick={() => setShowFilters(false)} className="lg:hidden">
                <FiX />
              </button>
            </div>

            <div>
              <label className="text-sm font-medium text-plum-dark/70 block mb-1">Keyword</label>
              <input
                value={filters.keyword}
                onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                placeholder="e.g. villa, garden"
                className="w-full bg-white/60 border border-plum/10 rounded-xl px-3 py-2 outline-none focus:border-plum/40"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-plum-dark/70 block mb-1">City</label>
              <input
                value={filters.city}
                onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                placeholder="e.g. Pune"
                className="w-full bg-white/60 border border-plum/10 rounded-xl px-3 py-2 outline-none focus:border-plum/40"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-plum-dark/70 block mb-1">Property type</label>
              <select
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                className="w-full bg-white/60 border border-plum/10 rounded-xl px-3 py-2 outline-none focus:border-plum/40"
              >
                <option value="">Any</option>
                <option value="apartment">Apartment</option>
                <option value="villa">Villa</option>
                <option value="house">House</option>
                <option value="office">Office</option>
                <option value="plot">Plot</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-plum-dark/70 block mb-1">Listing type</label>
              <select
                value={filters.listingType}
                onChange={(e) => setFilters({ ...filters, listingType: e.target.value })}
                className="w-full bg-white/60 border border-plum/10 rounded-xl px-3 py-2 outline-none focus:border-plum/40"
              >
                <option value="">Any</option>
                <option value="sale">For sale</option>
                <option value="rent">For rent</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-plum-dark/70 block mb-1">Bedrooms (BHK)</label>
              <select
                value={filters.bhk}
                onChange={(e) => setFilters({ ...filters, bhk: e.target.value })}
                className="w-full bg-white/60 border border-plum/10 rounded-xl px-3 py-2 outline-none focus:border-plum/40"
              >
                <option value="">Any</option>
                {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} BHK</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-plum-dark/70 block mb-1">Min price</label>
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                  className="w-full bg-white/60 border border-plum/10 rounded-xl px-3 py-2 outline-none focus:border-plum/40"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-plum-dark/70 block mb-1">Max price</label>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                  className="w-full bg-white/60 border border-plum/10 rounded-xl px-3 py-2 outline-none focus:border-plum/40"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button type="submit" className="btn-primary flex-1 !py-2.5 text-sm">Apply</button>
              <button type="button" onClick={clearFilters} className="btn-secondary flex-1 !py-2.5 text-sm">Clear</button>
            </div>

            {user && (
              <button
                type="button"
                onClick={saveCurrentSearch}
                className="w-full flex items-center justify-center gap-2 text-sm text-plum font-medium py-2 hover:underline"
              >
                <FiBookmark /> {searchSaved ? "Search saved!" : "Save this search"}
              </button>
            )}
          </form>
        </aside>

        {/* Results */}
        <div className="lg:col-span-3">
          {loading && <PropertyGridSkeleton count={6} />}

          {!loading && error && (
            <p className="text-center text-plum-dark/60 py-16">
              Couldn't load properties — make sure the backend is running.
            </p>
          )}

          {!loading && !error && properties.length === 0 && (
            <div className="glass-card p-12 text-center">
              <p className="text-plum-dark/70">No properties match those filters yet. Try widening your search.</p>
            </div>
          )}

          {!loading && !error && properties.length > 0 && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {properties.map((property, i) => (
                  <PropertyCard key={property._id} property={property} index={i} />
                ))}
              </div>

              {meta.pages > 1 && (
                <div className="flex justify-center gap-2 mt-10">
                  {Array.from({ length: meta.pages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setFilters({ ...filters, page: i + 1 })}
                      className={`w-10 h-10 rounded-full font-medium ${
                        meta.page === i + 1 ? "bg-plum text-cream" : "bg-white/60 text-plum-dark"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default PropertyListing;
