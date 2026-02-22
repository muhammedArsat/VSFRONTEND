import api from "../../../api/axios";
import { dummyResources } from "../data/resources.dummy";

// ===== DUMMY MODE =====
const USE_DUMMY = true;

export const getResourcesApi = async () => {
  if (USE_DUMMY) {
    return Promise.resolve({
      data: dummyResources,
    });
  }

  // ===== REAL BACKEND =====
  return api.get("/resources");
};
