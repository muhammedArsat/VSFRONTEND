import { useEffect } from "react";
import useWaitlist from "../../waitlist/hooks/useWaitlist";
import OfferCard from "../../waitlist/components/OfferCard";

import useDashboard from "../hooks/useDashboard";
import RecommendationCard from "../components/RecommendationCard";

const Dashboard = () => {
  // WAITLIST OFFERS
  const {
    offers,
    fetchOffers,
    acceptOffer,
  } = useWaitlist();

  // RECOMMENDATIONS
  const {
    recommendations,
    fetchRecommendations,
  } = useDashboard();

  useEffect(() => {
    fetchOffers();
    fetchRecommendations();
  }, []);

  console.log(recommendations)
  return (
    <div className="space-y-6">

      {/* OFFERS */}
      {offers
        .filter((o) => o.status === "OFFERED")
        .map((offer) => (
          <OfferCard
            key={offer.id}
            offer={offer}
            onAccept={acceptOffer}
          />
        ))}

      {/* RECOMMENDATIONS */}
      <div>
        <h2 className="text-xl font-bold mb-3">
          Recommended Resources
        </h2>

        {recommendations.length === 0 ? (
          <p className="text-gray-500">
            No recommendations yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {recommendations.map((r) => (
              <RecommendationCard
                key={r.resourceId}
                item={r}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default Dashboard;