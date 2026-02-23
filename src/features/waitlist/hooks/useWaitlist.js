import { useState } from "react";
import { useApp } from "../../../contexts/AppContext";

import {
  joinWaitlistApi,
  getMyOffersApi,
  acceptOfferApi,
  getMyWaitlistApi,
} from "../apis/waitlist.api";

export default function useWaitlist() {
  const { executeApi, loading, error } = useApp();

    const [offers, setOffers] = useState([]);
    const [entries, setEntries] = useState([]);

  // JOIN WAITLIST
  const joinWaitlist = async (payload) => {
    const res = await executeApi(() => joinWaitlistApi(payload));

    return res.data;
  };

  // FETCH OFFERS
  const fetchOffers = async () => {
    const res = await executeApi(() => getMyOffersApi());

    setOffers(res.data);
  };

  // ACCEPT OFFER
  const acceptOffer = async (id) => {
    await executeApi(() => acceptOfferApi(id));

    setOffers((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: "ACCEPTED" } : o)),
    );
  };
    
    const fetchMyWaitlist = async () => {
      const res = await executeApi(() => getMyWaitlistApi());

      setEntries(res.data);
    };

return {
  offers,
  entries,
  loading,
  error,

  joinWaitlist,
  fetchOffers,
  fetchMyWaitlist,
  acceptOffer,
};
}
