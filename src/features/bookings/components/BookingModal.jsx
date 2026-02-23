import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import useBookings from "../hooks/useBookings";
import { hasConflict } from "../utils/conflict";
import WaitlistJoinModal from "../../waitlist/components/WaitlistJoinModal";
import useBestSlots from "../../bestSlots/hooks/useBestSlots";
import BestSlotCard from "../../bestSlots/components/BestSlotCard";
export default function BookingModal({
  resource,
  onClose,
}) {
  const {
    createBooking,
    fetchResourceBookings,
    bookings,
    loading,
  } = useBookings();


  const {
  slots,
  fetchBestSlots,
  clearSlots,
} = useBestSlots();

  const [startLocal, setStartLocal] = useState("");
  const [endLocal, setEndLocal] = useState("");
  const [startUtc, setStartUtc] = useState("");
const [endUtc, setEndUtc] = useState("");
  const [showWaitlist, setShowWaitlist] = useState(false)
  // =========================
  // Load existing bookings
  // =========================
  useEffect(() => {
    if (!resource?.id) return;

    // fetch today's bookings initially
    const now = new Date();
    const start = new Date(now);
    start.setHours(0, 0, 0, 0);

    const end = new Date(now);
    end.setHours(23, 59, 59, 999);

    fetchResourceBookings(
      resource.id,
      start.toISOString(),
      end.toISOString()
    );
  }, [resource]);

  const toUtc = (v) =>
    new Date(v).toISOString();

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!startLocal || !endLocal) {
    toast.error("Select start and end time");
    return;
  }

  const startUtc = toUtc(startLocal);
  const endUtc = toUtc(endLocal);

  // FRONTEND CONFLICT CHECK
  if (hasConflict(startUtc, endUtc, bookings)) {

    await fetchBestSlots({
      date: startLocal.split("T")[0],
      durationMinutes:
        (new Date(endLocal) - new Date(startLocal)) /
        60000,
      resourceId: resource.id,
    });
    setShowWaitlist(true);

    // pass values safely
    setPendingSlot({
      startUtc,
      endUtc,
    });

    return;
  }

  try {
    await createBooking({
      resourceId: resource.id,
      startUtc,
      endUtc,
    });

    toast.success("Booking created");
    onClose();
  } catch (err) {
    toast.error(
      err?.response?.data?.message ||
      "Booking failed"
    );
  }
};

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl p-6 w-125 max-h-[90vh] overflow-y-auto">

        <h2 className="text-xl font-bold mb-4">
          Book {resource.type}
        </h2>

        <p className="text-sm text-gray-500 mb-4">
          Existing bookings are shown below.
        </p>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-3"
        >
          <input
            type="datetime-local"
            required
            value={startLocal}
            onChange={(e) =>
              setStartLocal(e.target.value)
            }
            className="border w-full rounded-lg px-3 py-2"
          />

          <input
            type="datetime-local"
            required
            value={endLocal}
            onChange={(e) =>
              setEndLocal(e.target.value)
            }
            className="border w-full rounded-lg px-3 py-2"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="border px-4 py-2 rounded-lg"
            >
              Close
            </button>

            <button
              disabled={loading}
              className="bg-black text-white px-4 py-2 rounded-lg"
            >
              {loading
                ? "Booking..."
                : "Confirm"}
            </button>
          </div>
        </form>
        {/* BEST SLOT SUGGESTIONS */}
{slots.length > 0 && (
  <div className="mt-6">
    <h3 className="font-semibold mb-2">
      Best Available Slots
    </h3>

    <div className="space-y-2">
      {slots.map((slot, i) => (
        <BestSlotCard
          key={i}
          slot={slot}
          onSelect={(s) => {
            // fill selected slot
            setStartLocal(
              new Date(s.startUtc)
                .toISOString()
                .slice(0, 16)
            );

            setEndLocal(
              new Date(s.endUtc)
                .toISOString()
                .slice(0, 16)
            );

            clearSlots();
            setShowWaitlist(false);
          }}
        />
      ))}
    </div>
  </div>
)}

{showWaitlist && <div className="mt-6">
    <h3 className="font-semibold mb-2">
      
          </h3>
 <WaitlistJoinModal
    resource={resource}
    startUtc={startUtc}
    endUtc={endUtc}
    onClose={() => setShowWaitlist(false)}
  />
          </div> }        
        {/* EXISTING BOOKINGS */}
        <div className="mt-6">
          <h3 className="font-semibold mb-2">
            Existing Bookings
          </h3>

          {bookings.length === 0 ? (
            <p className="text-sm text-gray-500">
              No bookings for this period.
            </p>
          ) : (
            <div className="space-y-2">
              {bookings.map((b) => (
                <div
                  key={b.id}
                  className="text-sm border rounded p-2 bg-gray-50"
                >
                  <p>
                    {new Date(
                      b.startUtc
                    ).toLocaleString("en-IN")}{" "}
                    →{" "}
                    {new Date(
                      b.endUtc
                    ).toLocaleString("en-IN")}
                  </p>

                  <span className="text-xs text-gray-500">
                    {b.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}