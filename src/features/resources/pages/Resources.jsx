import useResources from "../hooks/useResources";

import ResourceCard from "../components/ResourceCard";
import ResourceFilters from "../components/ResourceFilters";
import ResourceSkeleton from "../components/ResourceSkeleton";
import EmptyResources from "../components/EmptyResources";

export default function Resources() {
  const {
    loading = true,
    error,
    filteredResources,
    search,
    setSearch,
    type,
    setType,
    mode,
    setMode,
  } = useResources();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        Resources
      </h1>

      <ResourceFilters
        search={search}
        setSearch={setSearch}
        type={type}
        setType={setType}
        mode={mode}
        setMode={setMode}
      />

      {loading && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <ResourceSkeleton key={i} />
          ))}
        </div>
      )}

      {error && (
        <div className="text-red-500">
          Failed to load resources
        </div>
      )}

      {!loading && filteredResources.length === 0 && (
        <EmptyResources />
      )}

      {!loading && filteredResources.length > 0 && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredResources.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
            />
          ))}
        </div>
      )}
    </div>
  );
}