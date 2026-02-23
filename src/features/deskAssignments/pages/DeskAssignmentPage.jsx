import { useEffect, useState } from "react";
import useDeskAssignments from "../hooks/useDeskAssignments";
import DeskAssignmentTable from "../components/DeskAssignmentTable";
import DeskAssignmentModal from "../components/DeskAssignmentModal";

export default function DeskAssignmentsPage() {
  const {
    assignments,
    fetchAssignments,
    createAssignment,
    removeAssignment,
  } = useDeskAssignments();

  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchAssignments();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        Desk Assignments
      </h1>

      <button
        onClick={() => setOpen(true)}
        className="mb-4 bg-black text-white px-4 py-2 rounded"
      >
        Assign Desk
      </button>

      <DeskAssignmentTable
        assignments={assignments}
        onRemove={removeAssignment}
      />

      {open && (
        <DeskAssignmentModal
          onClose={() => setOpen(false)}
          onCreate={createAssignment}
        />
      )}
    </div>
  );
}