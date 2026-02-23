import { useState } from "react";
import toast from "react-hot-toast";

export default function DeskAssignmentModal({
  onClose,
  onCreate,
}) {
  const [resourceId, setResourceId] =
    useState("");
  const [userId, setUserId] = useState("");
  const [startUtc, setStartUtc] =
    useState("");
  const [endUtc, setEndUtc] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await onCreate({
        resourceId,
        userId,
        startUtc: new Date(
          startUtc
        ).toISOString(),
        endUtc: endUtc
          ? new Date(endUtc).toISOString()
          : null,
      });

      toast.success("Desk assigned");
      onClose();
    } catch {
      toast.error("Assignment failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">

      <div className="bg-white p-6 rounded-2xl w-[400px]">

        <h2 className="text-xl font-bold mb-4">
          Assign Desk
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-3"
        >
          <input
            placeholder="Desk Resource ID"
            value={resourceId}
            onChange={(e) =>
              setResourceId(e.target.value)
            }
            className="border w-full px-3 py-2 rounded"
          />

          <input
            placeholder="User ID"
            value={userId}
            onChange={(e) =>
              setUserId(e.target.value)
            }
            className="border w-full px-3 py-2 rounded"
          />

          <input
            type="datetime-local"
            value={startUtc}
            onChange={(e) =>
              setStartUtc(e.target.value)
            }
            className="border w-full px-3 py-2 rounded"
          />

          <input
            type="datetime-local"
            value={endUtc}
            onChange={(e) =>
              setEndUtc(e.target.value)
            }
            className="border w-full px-3 py-2 rounded"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="border px-3 py-1 rounded"
            >
              Cancel
            </button>

            <button className="bg-black text-white px-3 py-1 rounded">
              Assign
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}