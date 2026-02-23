export default function BestSlotCard({
  slot,
  onSelect,
}) {
  const startIST = new Date(
    slot.startUtc
  ).toLocaleString("en-IN");

  const endIST = new Date(
    slot.endUtc
  ).toLocaleString("en-IN");

  return (
    <div className="border rounded-xl p-3 bg-green-50 hover:bg-green-100 transition">

      <p className="text-sm font-semibold text-green-800">
        Suggested Slot
      </p>

      <p className="text-sm text-green-700">
        {startIST}
      </p>

      <p className="text-sm text-green-700">
        → {endIST}
      </p>

      <button
        onClick={() => onSelect(slot)}
        className="mt-2 bg-black text-white text-xs px-3 py-1 rounded"
      >
        Use this slot
      </button>
    </div>
  );
}