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

  // ====================================
  // CREATE BOOKING
  // ====================================
  const createBooking = async (payload) => {
    const res = await executeApi(() => createBookingApi(payload));

    const newBooking = res.data;

    // optimistic append (avoid duplicate)
    setBookings((prev) => {
      const exists = prev.some((b) => b.id === newBooking.id);

      return exists ? prev : [...prev, newBooking];
    });

    return newBooking;
  };

  // ====================================
  // FETCH USER BOOKINGS
  // ====================================
  const fetchUserBookings = async () => {
    const res = await executeApi(() => getUserBookingsApi());

    setBookings(res.data);
  };

  // ====================================
  // FETCH RESOURCE BOOKINGS
  // used in Booking Modal
  // ====================================
  const fetchResourceBookings = async (resourceId, startUtc, endUtc) => {
    const res = await executeApi(() =>
      getResourceBookingsApi(resourceId, startUtc, endUtc),
    );

    setBookings(res.data);
  };

  // ====================================
  // CANCEL BOOKING
  // ====================================
  const cancelBooking = async (id) => {
    await executeApi(() => cancelBookingApi(id));

    // optimistic UI update
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: "CANCELLED" } : b)),
    );
  };

  // ====================================
  // CLEAR BOOKINGS (useful later)
  // ====================================
  const clearBookings = () => {
    setBookings([]);
  };

  // ====================================
  // RETURN
  // ====================================
  return {
    // state
    bookings,
    loading,
    error,

    // actions
    createBooking,
    fetchUserBookings,
    fetchResourceBookings,
    cancelBooking,
    clearBookings,
  };
}
