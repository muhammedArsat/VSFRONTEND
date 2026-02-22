import { useState } from "react";

export default function ResourceFormModal({
  onClose,
  onSubmit,
  initialData,
  departments = [],
  floors = [],
}) {
  const [form, setForm] = useState(
    initialData || {
      type: "ROOM",
      mode: "HOT_DESK",
      department: { id: "" },
      floor: { id: "" },
      metadata: "{}",
    }
  );

  const handleChange = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ensure metadata stored as string (backend jsonb)
    const payload = {
      ...form,
      metadata:
        typeof form.metadata === "string"
          ? form.metadata
          : JSON.stringify(form.metadata),
    };

    onSubmit(payload);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-6 w-[500px] max-h-[90vh] overflow-y-auto">

        <h2 className="text-xl font-bold mb-4">
          {initialData ? "Edit Resource" : "Add Resource"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* TYPE */}
          <div>
            <label className="text-sm font-medium block mb-1">
              Type
            </label>
            <select
              value={form.type}
              onChange={(e) =>
                handleChange("type", e.target.value)
              }
              className="border w-full rounded-lg p-2"
            >
              <option value="ROOM">ROOM</option>
              <option value="DESK">DESK</option>
              <option value="PARKING">PARKING</option>
            </select>
          </div>

          {/* MODE */}
          <div>
            <label className="text-sm font-medium block mb-1">
              Mode
            </label>
            <select
              value={form.mode}
              onChange={(e) =>
                handleChange("mode", e.target.value)
              }
              className="border w-full rounded-lg p-2"
            >
              <option value="HOT_DESK">HOT_DESK</option>
              <option value="ASSIGNED">ASSIGNED</option>
            </select>
          </div>

          {/* DEPARTMENT */}
          <div>
            <label className="text-sm font-medium block mb-1">
              Department
            </label>
            <select
              value={form.department?.id || ""}
              onChange={(e) =>
                handleChange("department", {
                  id: Number(e.target.value),
                })
              }
              className="border w-full rounded-lg p-2"
              required
            >
              <option value="">Select Department</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          {/* FLOOR */}
          <div>
            <label className="text-sm font-medium block mb-1">
              Floor
            </label>
            <select
              value={form.floor?.id || ""}
              onChange={(e) =>
                handleChange("floor", {
                  id: Number(e.target.value),
                })
              }
              className="border w-full rounded-lg p-2"
              required
            >
              <option value="">Select Floor</option>
              {floors.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>

          {/* METADATA */}
          <div>
            <label className="text-sm font-medium block mb-1">
              Metadata (JSON)
            </label>

            <textarea
              value={form.metadata}
              onChange={(e) =>
                handleChange("metadata", e.target.value)
              }
              rows={5}
              className="border w-full rounded-lg p-2 font-mono text-sm"
              placeholder='{"capacity":8,"features":["TV"]}'
            />
          </div>

          {/* ACTIONS */}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="border px-4 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-black text-white px-4 py-2 rounded-lg"
            >
              Save
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}