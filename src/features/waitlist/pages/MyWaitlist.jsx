import { useEffect } from "react";
import useWaitlist from "../hooks/useWaitlist";
import WaitlistTable from "../components/WaitlistTable";

export default function MyWaitlist() {
  const {
    entries,
    fetchMyWaitlist,
    loading,
    error,
  } = useWaitlist();

  useEffect(() => {
    fetchMyWaitlist();
  }, []);

  if (loading) {
    return <p>Loading waitlist...</p>;
  }

  if (error) {
    return (
      <p className="text-red-500">
        Failed to load waitlist
      </p>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        My Waitlist
      </h1>

      <WaitlistTable entries={entries} />
    </div>
  );
}