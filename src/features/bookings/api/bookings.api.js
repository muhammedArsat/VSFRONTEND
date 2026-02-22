import api from "../../../api/axios";
import { dummyBookings } from "../data/bookings.dummy";

const USE_DUMMY = true;

// ============================
// POST /api/bookings
// ============================
export const createBookingApi = async (payload) => {
  if (USE_DUMMY) {
    return Promise.resolve({
      data: {
        id: Date.now(),
        ...payload,
        status: "CONFIRMED",
      },
    });
  }

  return api.post("/bookings", payload);
};

// ============================
// PATCH /api/bookings/{id}/cancel
// ============================
export const cancelBookingApi = (id) => {
  if (USE_DUMMY) return Promise.resolve();

  return api.patch(`/bookings/${id}/cancel`);
};

// ============================
// GET /api/bookings/user
// ============================
export const getUserBookingsApi = () => {
  if (USE_DUMMY) {
    return Promise.resolve({ data: dummyBookings });
  }

  return api.get("/bookings/user");
};

// ============================
// GET /api/bookings/resource/{id}
// ============================
export const getResourceBookingsApi = (resourceId, startUtc, endUtc) => {
  if (USE_DUMMY) {
    return Promise.resolve({ data: dummyBookings });
  }

  return api.get(`/bookings/resource/${resourceId}`, {
    params: { startUtc, endUtc },
  });
};

// ============================
// GET /api/bookings/range
// ============================
export const getRangeBookingsApi = (startUtc, endUtc) => {
  if (USE_DUMMY) {
    return Promise.resolve({ data: dummyBookings });
  }

  return api.get("/bookings/range", {
    params: { startUtc, endUtc },
  });
};
