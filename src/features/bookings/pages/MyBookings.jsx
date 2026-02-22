import { useEffect } from "react";
import useBookings from "../hooks/useBookings";
import BookingCard from "../components/BookingCard";
import EmptyBooking from '../components/EmptyBooking'
export default function MyBookings() {
  const {
    bookings,
    fetchUserBookings,
    cancelBooking,
    loading,
    error,
  } = useBookings();

  useEffect(() => {
    fetchUserBookings();
  }, []);

  if (loading) return <div>Loading...</div>;

  if (error)
    return <div className="text-red-500">Error</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        My Bookings
      </h1>

      {bookings.length === 0 ? (
        <EmptyBooking/>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {bookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onCancel={cancelBooking}
            />
          ))}
        </div>
      )}
    </div>
  );
}