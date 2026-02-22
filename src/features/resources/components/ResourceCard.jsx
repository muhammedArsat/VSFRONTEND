import { useState } from "react";
import BookingModal from "../../bookings/components/BookingModal";

export default function ResourceCard({ resource }) {
  const metadata = resource.metadata
    ? JSON.parse(resource.metadata)
    : {};

  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold">
          {resource.type}
        </h3>

        <span className="text-xs bg-gray-100 px-2 py-1 rounded">
          {resource.mode}
        </span>
      </div>

      <p className="text-sm text-gray-600">
        Department: {resource.department?.name}
      </p>

      <p className="text-sm text-gray-600">
        Floor: {resource.floor?.name}
      </p>

      <div className="mt-3">
        <p className="text-xs font-medium text-gray-500 mb-1">
          Metadata
        </p>

        <div className="text-xs bg-gray-50 p-2 rounded">
          {Object.keys(metadata).length === 0
            ? "No metadata"
            : Object.entries(metadata).map(([k, v]) => (
                <p key={k}>
                  <span className="font-medium">{k}:</span>{" "}
                  {Array.isArray(v) ? v.join(", ") : String(v)}
                </p>
              ))}
        </div>
        {resource.mode === "HOT_DESK" ? (
         <button
  onClick={() => setOpen(true)}
  className="mt-3 bg-black text-white px-3 py-1 rounded-lg text-sm"
>
  Book
</button>
) : (
  <p className="text-sm text-gray-500">
    Assigned Desk (Admin Managed)
  </p>
)}


      </div>
      {open && (
  <BookingModal
    resource={resource}
    onClose={() => setOpen(false)}
  />
)}
    </div>
  );
}