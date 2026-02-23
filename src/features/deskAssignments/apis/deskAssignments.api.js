import api from "../../../api/axios";

const USE_DUMMY = true;

// =====================
// DUMMY DATA
// =====================
const dummyAssignments = [
  {
    id: 1,
    resource: { id: 2, type: "DESK" },
    user: { id: 1, name: "Admin User" },
    startUtc: "2026-02-23T04:30:00Z",
    endUtc: null,
  },
];

// =====================
// GET ALL
// =====================
export const getDeskAssignmentsApi = () => {
  if (USE_DUMMY) {
    return Promise.resolve({
      data: dummyAssignments,
    });
  }

  return api.get("/desk-assignments");
};

// =====================
// CREATE
// =====================
export const createDeskAssignmentApi = (payload) => {
  if (USE_DUMMY) {
    return Promise.resolve({
      data: {
        id: Date.now(),
        ...payload,
      },
    });
  }

  return api.post("/desk-assignments", payload);
};

// =====================
// DELETE
// =====================
export const deleteDeskAssignmentApi = (id) => {
  if (USE_DUMMY) {
    return Promise.resolve();
  }

  return api.delete(`/desk-assignments/${id}`);
};
