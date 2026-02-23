import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import useWaitlist from "../hooks/useWaitlist";

export default function OfferCard({ offer }) {
  const { acceptOffer } = useWaitlist();

  const [timeLeft, setTimeLeft] = useState("");

  // =========================
  // Countdown Timer
  // =========================
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const expiry = new Date(
        offer.expiresAtUtc
      ).getTime();

      const diff = expiry - now;

      if (diff <= 0) {
        setTimeLeft("Expired");
        clearInterval(interval);
        return;
      }

      const mins = Math.floor(diff / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      setTimeLeft(
        `${mins}:${secs.toString().padStart(2, "0")}`
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [offer.expiresAtUtc]);

  // =========================
  // ACCEPT OFFER
  // =========================
  const handleAccept = async () => {
    try {
      await acceptOffer(offer.id);
      toast.success("Offer accepted!");
    } catch {
      toast.error("Failed to accept");
    }
  };

  return (
    <div className="bg-yellow-50 border border-yellow-300 rounded-2xl p-4 shadow-sm">

      <div className="flex justify-between items-center">

        <div>
          <h3 className="font-semibold text-yellow-800">
            Offer Available 🎉
          </h3>

          <p className="text-sm text-yellow-700">
            Resource ID:{" "}
            {offer.waitlistEntry.resource.id}
          </p>

          <p className="text-xs text-yellow-600">
            Expires in: {timeLeft}
          </p>
        </div>

        {offer.status === "OFFERED" && (
          <button
            onClick={handleAccept}
            className="bg-black text-white px-3 py-1 rounded-lg text-sm"
          >
            Accept
          </button>
        )}
      </div>

    </div>
  );
}