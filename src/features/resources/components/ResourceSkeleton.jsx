export default function ResourceSkeleton() {
  return (
    <div className="border rounded-2xl p-5 animate-pulse bg-white">
      <div className="h-5 bg-gray-200 rounded w-1/2 mb-3"></div>
      <div className="h-3 bg-gray-200 rounded mb-2"></div>
      <div className="h-3 bg-gray-200 rounded mb-2"></div>
      <div className="h-10 bg-gray-100 rounded mt-3"></div>
    </div>
  );
}