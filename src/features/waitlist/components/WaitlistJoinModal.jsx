import toast from "react-hot-toast";
import useWaitlist from "../hooks/useWaitlist";

export default function WaitlistJoinModal({
  resource,
  startUtc,
  endUtc,
  onClose,
}) {
  const { joinWaitlist, loading } =
    useWaitlist();

  const handleJoin = async () => {
    try {
      await joinWaitlist({
        resourceId: resource.id,
        startUtc,
        endUtc,
      });

      toast.success("Added to waitlist");
      onClose();
    } catch {
      toast.error("Failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white p-6 rounded-2xl w-[400px]">

        <h2 className="text-lg font-bold mb-3">
          Slot Unavailable
        </h2>

        <p className="text-sm text-gray-600 mb-4">
          Join waitlist for this slot?
        </p>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="border px-3 py-1 rounded"
          >
            Cancel
          </button>

          <button
            disabled={loading}
            onClick={handleJoin}
            className="bg-black text-white px-3 py-1 rounded"
          >
            Join Waitlist
          </button>
        </div>

      </div>
    </div>
  );
}