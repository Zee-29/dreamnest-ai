const PropertySkeleton = () => (
  <div className="glass-card overflow-hidden animate-pulse">
    <div className="h-56 bg-lilac-light rounded-t-4xl" />
    <div className="p-6 space-y-3">
      <div className="h-5 w-24 bg-lilac-light rounded-full" />
      <div className="h-5 w-3/4 bg-lilac-light rounded-full" />
      <div className="h-4 w-1/2 bg-lilac-light rounded-full" />
      <div className="flex gap-4 pt-4 border-t border-plum/10">
        <div className="h-4 w-12 bg-lilac-light rounded-full" />
        <div className="h-4 w-12 bg-lilac-light rounded-full" />
        <div className="h-4 w-16 bg-lilac-light rounded-full" />
      </div>
    </div>
  </div>
);

export const PropertyGridSkeleton = ({ count = 6 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {Array.from({ length: count }).map((_, i) => (
      <PropertySkeleton key={i} />
    ))}
  </div>
);

export default PropertySkeleton;
