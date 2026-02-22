import api from "../../../api/axios";
import { dummyResources } from "../data/resources.dummy";

const USE_DUMMY = true;

// =======================
// GET ALL
// =======================
export const getResourcesApi = async () => {
  if (USE_DUMMY) {
    return Promise.resolve({ data: dummyResources });
  }

  return api.get("/resources");
};

// =======================
// CREATE
// =======================
export const createResourceApi = async (payload) => {
  if (USE_DUMMY) {
    return Promise.resolve({
      data: { id: Date.now(), ...payload },
    });
  }

  return api.post("/resources", payload);
};

// =======================
// UPDATE
// =======================
export const updateResourceApi = async (id, payload) => {
  if (USE_DUMMY) {
    return Promise.resolve({
      data: { id, ...payload },
    });
  }

  return api.put(`/resources/${id}`, payload);
};

// =======================
// DELETE
// =======================
export const deleteResourceApi = async (id) => {
  if (USE_DUMMY) {
    return Promise.resolve();
  }

  return api.delete(`/resources/${id}`);
};