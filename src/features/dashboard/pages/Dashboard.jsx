import { useEffect } from "react";
import useWaitlist from "../../waitlist/hooks/useWaitlist";
import OfferCard from "../../waitlist/components/OfferCard";

const Dashboard = () => {
  const {
    offers,
    fetchOffers,
    acceptOffer,
  } = useWaitlist();

  useEffect(() => {
    fetchOffers();
  }, []);

  return (
    <div className="space-y-3">

      {offers
        .filter((o) => o.status === "OFFERED")
        .map((offer) => (
          <OfferCard
            key={offer.id}
            offer={offer}
            onAccept={acceptOffer}
          />
        ))}

    </div>
  );
};

export default Dashboard;