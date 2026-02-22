import { useState } from "react";
import { useApp } from "../../../contexts/AppContext";

import {
  createBookingApi,
  getUserBookingsApi,
  getResourceBookingsApi,
  cancelBookingApi,
} from "../api/bookings.api";

export default function useBookings() {
  const { executeApi, loading, error } = useApp();

  const [bookings, setBookings] = useState([]);

  // ======================
  // CREATE BOOKING
  // ======================
  const createBooking = async (payload) => {
    const res = await executeApi(() => createBookingApi(payload));

    return res.data;
  };

  // ======================
  // GET USER BOOKINGS
  // ======================
  const fetchUserBookings = async () => {
    const res = await executeApi(() => getUserBookingsApi());

    setBookings(res.data);
  };

  // ======================
  // GET RESOURCE BOOKINGS
  // ======================
  const fetchResourceBookings = async (resourceId, startUtc, endUtc) => {
    const res = await executeApi(() =>
      getResourceBookingsApi(resourceId, startUtc, endUtc),
    );

    setBookings(res.data);
  };

  // ======================
  // CANCEL BOOKING
  // ======================
  const cancelBooking = async (id) => {
    await executeApi(() => cancelBookingApi(id));

    // optimistic update
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: "CANCELLED" } : b)),
    );
  };

  return {
    bookings,
    loading,
    error,

    createBooking,
    fetchUserBookings,
    fetchResourceBookings,
    cancelBooking,
  };
}
