import { useState } from "react";
import toast from "react-hot-toast";
import useBookings from "../hooks/useBookings";

export default function BookingModal({
  resource,
  onClose,
}) {
  const { createBooking, loading } = useBookings();

  const [startUtc, setStartUtc] = useState("");
  const [endUtc, setEndUtc] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createBooking({
        resourceId: resource.id,
        startUtc,
        endUtc,
      });

      toast.success("Booking created");
      onClose();
    } catch {
      toast.error("Booking failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-2xl w-100">

        <h2 className="text-xl font-bold mb-4">
          Book {resource.type}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">

          <input
            type="datetime-local"
            required
            value={startUtc}
            onChange={(e) => setStartUtc(e.target.value)}
            className="border w-full rounded-lg px-3 py-2"
          />

          <input
            type="datetime-local"
            required
            value={endUtc}
            onChange={(e) => setEndUtc(e.target.value)}
            className="border w-full rounded-lg px-3 py-2"
          />

          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="border px-4 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              disabled={loading}
              className="bg-black text-white px-4 py-2 rounded-lg"
            >
              {loading ? "Booking..." : "Confirm"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}