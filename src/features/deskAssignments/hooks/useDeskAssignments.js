import { useState } from "react";
import { useApp } from "../../../contexts/AppContext";

import {
  getDeskAssignmentsApi,
  createDeskAssignmentApi,
  deleteDeskAssignmentApi,
} from "../apis/deskAssignments.api";

export default function useDeskAssignments() {
  const { executeApi, loading, error } = useApp();

  const [assignments, setAssignments] = useState([]);

  // =====================
  // FETCH
  // =====================
  const fetchAssignments = async () => {
    const res = await executeApi(() => getDeskAssignmentsApi());

    setAssignments(res.data);
  };

  // =====================
  // CREATE
  // =====================
  const createAssignment = async (payload) => {
    const res = await executeApi(() => createDeskAssignmentApi(payload));

    setAssignments((prev) => [...prev, res.data]);
  };

  // =====================
  // DELETE
  // =====================
  const removeAssignment = async (id) => {
    await executeApi(() => deleteDeskAssignmentApi(id));

    setAssignments((prev) => prev.filter((a) => a.id !== id));
  };

  return {
    assignments,
    loading,
    error,
    fetchAssignments,
    createAssignment,
    removeAssignment,
  };
}
