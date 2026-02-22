import { useState } from "react";
import useResources from "../hooks/useResources";
import ResourceCard from "../components/ResourceCard";
import ResourceFormModal from "../components/ResourceFormModal";
import { useAuth } from "../../../contexts/AuthContext";

export default function Resources() {
  const { user } = useAuth();
  const isAdmin =
    user?.role === "SYSTEM_ADMIN";

  const {
    resources,
    createResource,
    updateResource,
    deleteResource,
  } = useResources();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">
          Resources
        </h1>

        {isAdmin && (
          <button
            onClick={() => {
              setEditing(null);
              setOpen(true);
            }}
            className="bg-black text-white px-4 py-2 rounded"
          >
            + Add Resource
          </button>
        )}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {resources.map((r) => (
          <ResourceCard
            key={r.id}
            resource={r}
            isAdmin={isAdmin}
            onEdit={(res) => {
              setEditing(res);
              setOpen(true);
            }}
            onDelete={deleteResource}
          />
        ))}
      </div>

      {open && (
        <ResourceFormModal
          initialData={editing}
          onClose={() => setOpen(false)}
          onSubmit={(data) =>
            editing
              ? updateResource(editing.id, data)
              : createResource(data)
          }
        />
      )}
    </div>
  );
}