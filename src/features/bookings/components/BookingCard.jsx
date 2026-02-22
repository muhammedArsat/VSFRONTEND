import toast from "react-hot-toast";
import { formatUtcToIST } from "../utils/time";

export default function BookingCard({
  booking,
  onCancel,
}) {
  const isCancelled =
    booking.status === "CANCELLED";

  const handleCancel = async () => {
    try {
      await onCancel(booking.id);
      toast.success("Booking cancelled");
    } catch {
      toast.error("Cancel failed");
    }
  };

  return (
    <div className="border rounded-2xl p-4 bg-white shadow-sm">

      <h3 className="font-semibold mb-2">
        Resource ID: {booking.resourceId}
      </h3>

      <p className="text-sm text-gray-600">
        Start: {formatUtcToIST(booking.startUtc)}
      </p>

      <p className="text-sm text-gray-600">
        End: {formatUtcToIST(booking.endUtc)}
      </p>

      <div className="flex justify-between items-center mt-3">
        <span
          className={`text-xs px-2 py-1 rounded ${
            isCancelled
              ? "bg-red-100 text-red-600"
              : "bg-green-100 text-green-700"
          }`}
        >
          {booking.status}
        </span>

        {!isCancelled && (
          <button
            onClick={handleCancel}
            className="text-sm bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}