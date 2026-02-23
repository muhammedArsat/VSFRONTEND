import api from "../../../api/axios";

const USE_DUMMY = true;

const dummyRecommendations = [
  {
    resourceId: 1,
    resourceName: "Room Alpha",
    bookingCount: 12,
  },
  {
    resourceId: 2,
    resourceName: "Desk A12",
    bookingCount: 8,
  },
  {
    resourceId: 3,
    resourceName: "Parking P3",
    bookingCount: 5,
  },
];

// =========================
// GET RECOMMENDATIONS
// =========================
export const getRecommendationsApi = () => {
  if (USE_DUMMY) {
    return Promise.resolve({
      data: dummyRecommendations,
    });
  }

  return api.get("/dashboard/recommendations");
};
