import api from "../../../api/axios";

const USE_DUMMY = true;

const dummySlots = [
  {
    startUtc: "2026-02-23T04:30:00Z",
    endUtc: "2026-02-23T05:30:00Z",
  },
  {
    startUtc: "2026-02-23T06:00:00Z",
    endUtc: "2026-02-23T07:00:00Z",
  },
];

export const getBestSlotsApi = (params) => {
  if (USE_DUMMY) {
    return Promise.resolve({ data: dummySlots });
  }

  return api.get("/best-slot.search", { params });
};
