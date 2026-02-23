export default function RecommendationCard({
  item,
}) {
  return (
    <div className="bg-white border rounded-2xl p-4 shadow-sm hover:shadow-md transition">

      <h3 className="text-lg font-semibold">
        {item.resourceName}
      </h3>

      <p className="text-sm text-gray-600 mt-1">
        Booked {item.bookingCount} times
      </p>

    </div>
  );
}